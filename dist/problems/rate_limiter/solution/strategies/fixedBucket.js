"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FixedBucketRateLimiter {
    constructor(config) {
        this.fixedWindow = new Map();
        this.config = config;
    }
    isAllowed(user) {
        let state = this.fixedWindow.get(user.userId);
        const now = Date.now();
        if (!state) {
            state = {
                count: 0,
                startTime: now
            };
            this.fixedWindow.set(user.userId, state);
        }
        // check and update count
        if (now - state.startTime >= this.config.windowSize) {
            state.count = 0;
            state.startTime = now;
        }
        if (state.count < this.config.maxRequest) {
            state.count += 1;
            return true;
        }
        return false;
    }
}
