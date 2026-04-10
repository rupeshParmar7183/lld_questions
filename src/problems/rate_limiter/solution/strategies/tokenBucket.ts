import { RateLimiter } from "../interface";
import { RateLimiterConfig } from "../ratelimiter_config";
import { User } from "../user";

export class TokenBucketRateLimiter implements RateLimiter{
    config: RateLimiterConfig;
    type: string = "Token Bucket";
    tokenBucket: Map<string, {tokens : number , lastFilledTIme: number}> = new Map();
    constructor(config: RateLimiterConfig){
        this.config = config;
    }


    isAllowed(user: User): boolean {
        const now = Date.now();
        let state = this.tokenBucket.get(user.userId);
        if(!state){
            state = {
                tokens:this.config.maxRequest,
                lastFilledTIme:now
            }
            this.tokenBucket.set(user.userId, state);
        }

        this.refillIfNeeded(state,now);

        if(state.tokens >= 1){
            state.tokens -= 1;
            return true;
        }
        return false;
    }


    refillIfNeeded(state :{tokens: number,lastFilledTIme:number } , now: number) : void{
        const refillRate = this.config.maxRequest / this.config.windowSize; // how much token filled in second
        const timeElapsed  = (now - state.lastFilledTIme) /1000; // how much second goen after last filled
        if(timeElapsed  <= 0)return;

        let tokenAddToBucket = Math.floor(refillRate*timeElapsed );

        if (tokenAddToBucket > 0) {
            state.tokens = Math.min(this.config.maxRequest, state.tokens + tokenAddToBucket);
            // state.lastFilledTIme = now;
            state.lastFilledTIme += (tokenAddToBucket / refillRate) * 1000;
        }
    }

}