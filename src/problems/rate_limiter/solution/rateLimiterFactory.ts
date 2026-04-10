import { RateLimiterType } from "./enums";
import { RateLimiterConfig } from "./ratelimiter_config";
import {FixedBucketRateLimiter} from "./strategies/fixedWindow"
import { LeakyBucketRateLimiter } from "./strategies/leakyBucket";
import { SlidingWindowRateLimiter } from "./strategies/slidingWindow";
import { TokenBucketRateLimiter } from "./strategies/tokenBucket";

export class RateLimiterFactory{
    static getRateLimiter(type:RateLimiterType, config : RateLimiterConfig){
        switch (type) {
            case RateLimiterType.FIXED_WINDOW:
                return new  FixedBucketRateLimiter(config);
                break;
            case RateLimiterType.SLIDING_WINDOW:
                return new SlidingWindowRateLimiter(config);
                break;
            case RateLimiterType.TOKEN_BUCKET:
                return new TokenBucketRateLimiter(config); 
                break;  
            case RateLimiterType.Leaky_BUCKET:
                return new LeakyBucketRateLimiter(config); 
                 break;      
            default:
                throw new Error(`Unknown rate limiter type: ${type}`);
                break;
        }
    }
}