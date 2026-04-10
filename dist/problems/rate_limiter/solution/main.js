"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const enums_1 = require("./enums");
const ratelimiter_config_1 = require("./ratelimiter_config");
const rateLimiterStrategy_1 = require("./rateLimiterStrategy");
const tierConfigs = new Map();
tierConfigs.set(enums_1.UserTier.FREE, {
    type: enums_1.RateLimiterType.SLIDING_WINDOW,
    config: new ratelimiter_config_1.RateLimiterConfig(10, 10) // 10 requests per 10 seconds
});
tierConfigs.set(enums_1.UserTier.PREMIUM, {
    type: enums_1.RateLimiterType.TOKEN_BUCKET,
    config: new ratelimiter_config_1.RateLimiterConfig(15, 60) // 15 requests per 60 seconds
});
let rateLimiterStrategy = new rateLimiterStrategy_1.RateLimiterStrategy(tierConfigs);
// Example usage
const user_1 = require("./user");
const user1 = new user_1.User("user1", enums_1.UserTier.FREE);
const user2 = new user_1.User("user2", enums_1.UserTier.PREMIUM);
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
