"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiterStrategy = void 0;
const rateLimiterFactory_1 = require("./rateLimiterFactory");
class RateLimiterStrategy {
    constructor(rateLimiter) {
        this.rateLimiter = new Map();
        for (let [tier, { type, config }] of rateLimiter) {
            const rateLimiter = rateLimiterFactory_1.RateLimiterFactory.getRateLimiter(type, config);
            this.rateLimiter.set(tier, rateLimiter);
        }
    }
    allowRequest(user) {
        const rateLimiter = this.rateLimiter.get(user.tier);
        if (!rateLimiter) {
            throw new Error(`No rate limiter found for user tier: ${user.tier}`);
        }
        return rateLimiter.isAllowed(user);
    }
}
exports.RateLimiterStrategy = RateLimiterStrategy;
