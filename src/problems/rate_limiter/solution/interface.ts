import {User} from "./user.js"
import { RateLimiterConfig } from "./ratelimiter_config.js";
interface RateLimiter{
    config : RateLimiterConfig;
    isAllowed(user: User): boolean;
} 

export {RateLimiter}