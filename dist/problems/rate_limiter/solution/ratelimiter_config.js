"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiterConfig = void 0;
class RateLimiterConfig {
    constructor(maxRequest, windowSize) {
        this.maxRequest = maxRequest;
        this.windowSize = windowSize;
    }
}
exports.RateLimiterConfig = RateLimiterConfig;
