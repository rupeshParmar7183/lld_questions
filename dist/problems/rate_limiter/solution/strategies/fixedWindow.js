"use strict";
// import { RateLimiter } from "../interface";
// import { RateLimiterConfig } from "../ratelimiter_config";
// import { User } from "../user";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FixedBucketRateLimiter = void 0;
class FixedBucketRateLimiter {
    constructor(config) {
        this.type = "Fixed Window";
        this.fixedWindow = new Map();
        this.config = config;
    }
    isAllowed(user) {
        let now = Date.now();
        let rateLimit = this.fixedWindow.get(user.userId);
        if (!rateLimit) {
            rateLimit = {
                count: 0,
                startTime: now
            };
            this.fixedWindow.set(user.userId, rateLimit);
        }
        // refill if window passed
        this.refillRateLimiter(rateLimit, now);
        if (rateLimit.count < this.config.maxRequest) {
            rateLimit.count += 1;
            return true;
        }
        return false;
    }
    refillRateLimiter(rateLimit, now) {
        let windowTime = this.config.windowSize * 1000;
        if (now - rateLimit.startTime >= windowTime) {
            rateLimit.count = 0;
            rateLimit.startTime = now;
        }
    }
}
exports.FixedBucketRateLimiter = FixedBucketRateLimiter;
