"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiterFactory = void 0;
const enums_1 = require("./enums");
const fixedWindow_1 = require("./strategies/fixedWindow");
const leakyBucket_1 = require("./strategies/leakyBucket");
const slidingWindow_1 = require("./strategies/slidingWindow");
const tokenBucket_1 = require("./strategies/tokenBucket");
class RateLimiterFactory {
    static getRateLimiter(type, config) {
        switch (type) {
            case enums_1.RateLimiterType.FIXED_WINDOW:
                return new fixedWindow_1.FixedBucketRateLimiter(config);
                break;
            case enums_1.RateLimiterType.SLIDING_WINDOW:
                return new slidingWindow_1.SlidingWindowRateLimiter(config);
                break;
            case enums_1.RateLimiterType.TOKEN_BUCKET:
                return new tokenBucket_1.TokenBucketRateLimiter(config);
                break;
            case enums_1.RateLimiterType.Leaky_BUCKET:
                return new leakyBucket_1.LeakyBucketRateLimiter(config);
                break;
            default:
                throw new Error(`Unknown rate limiter type: ${type}`);
                break;
        }
    }
}
exports.RateLimiterFactory = RateLimiterFactory;
