import { TireConfig, UserTier } from "./enums";
import { RateLimiter } from "./interface";
import { RateLimiterFactory } from "./rateLimiterFactory";
import { User } from "./user";


export class RateLimiterStrategy{
    private rateLimiter: Map<UserTier,RateLimiter> = new Map();
    constructor(rateLimiter: Map<UserTier,TireConfig>){
        for(let [tier, {type,config}] of rateLimiter){
            const rateLimiter = RateLimiterFactory.getRateLimiter(type, config);
            this.rateLimiter.set(tier, rateLimiter);
        }
    }

    allowRequest( user: User): boolean{
        const rateLimiter = this.rateLimiter.get(user.tier);
        if(!rateLimiter){
            throw new Error(`No rate limiter found for user tier: ${user.tier}`);
        }   
        return rateLimiter.isAllowed(user);
    }
}