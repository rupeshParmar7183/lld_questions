import { UserTier, TireConfig, RateLimiterType } from "./enums";
import { RateLimiterConfig } from "./ratelimiter_config";
import { RateLimiterStrategy } from "./rateLimiterStrategy";


const tierConfigs = new Map<UserTier, TireConfig>();
tierConfigs.set(UserTier.FREE, {
    type: RateLimiterType.SLIDING_WINDOW,
    config: new RateLimiterConfig(10, 10) // 10 requests per 10 seconds
});
tierConfigs.set(UserTier.PREMIUM, {
    type: RateLimiterType.TOKEN_BUCKET,
    config: new RateLimiterConfig(15, 60) // 15 requests per 60 seconds
});


let rateLimiterStrategy = new RateLimiterStrategy(tierConfigs);

// Example usage
import { User } from "./user";
const user1 = new User("user1", UserTier.FREE);
const user2 = new User("user2", UserTier.PREMIUM);


let counter = 0;
setInterval(() => {
    console.log(`After 2 second...`);

    for (let i = 0; i < 2; i++) {

        counter++;
        console.log(`Request ${counter} for user1: ${rateLimiterStrategy.allowRequest(user1)}`);
        //console.log(`Request ${i+1} for user2: ${rateLimiterStrategy.allowRequest( user2)}`);
    }
    //console.log(`Request for user2: ${rateLimiterStrategy.allowRequest( user2)}`);
}, 1000);




