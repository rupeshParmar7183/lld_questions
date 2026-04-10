import { RateLimiterConfig } from "./ratelimiter_config"

export enum UserTier{
    FREE,
    PREMIUM
}

export enum RateLimiterType {
    TOKEN_BUCKET = "TOKEN_BUCKET",
    FIXED_WINDOW = "FIXED_WINDOW",
    SLIDING_WINDOW = "SLIDING_WINDOW",
    Leaky_BUCKET = "LEAKY_BUCKET"
}

export type TireConfig = {
    type:RateLimiterType,
    config:RateLimiterConfig
}





