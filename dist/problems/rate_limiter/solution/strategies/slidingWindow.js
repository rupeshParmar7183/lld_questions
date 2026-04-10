"use strict";
// import { RateLimiter } from "../interface";
// import { RateLimiterConfig } from "../ratelimiter_config";
// import { User } from "../user";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SlidingWindowRateLimiter = void 0;
class SlidingWindowRateLimiter {
    constructor(config) {
        this.type = "Sliding Window";
        this.store = new Map();
        // 🔥 fixed number of buckets
        this.BUCKET_COUNT = 10;
        this.config = config;
    }
    isAllowed(user) {
        let now = Date.now();
        const windowSizeMs = this.config.windowSize * 1000;
        const bucketSizeMs = Math.floor(windowSizeMs / this.BUCKET_COUNT);
        const currentBucket = Math.floor(now / bucketSizeMs);
        let state = this.store.get(user.userId);
        if (!state) {
            state = {
                buckets: new Map(),
                totalCount: 0
            };
            this.store.set(user.userId, state);
        }
        // ✅ cleanup old buckets
        this.cleanup(state, currentBucket);
        if (state.totalCount < this.config.maxRequest) {
            const count = state.buckets.get(currentBucket) || 0;
            state.buckets.set(currentBucket, count + 1);
            state.totalCount += 1;
            return true;
        }
        return false;
    }
    cleanup(state, currentBucket) {
        const minValidBucket = currentBucket - this.BUCKET_COUNT;
        for (const [bucket, count] of state.buckets) {
            if (bucket <= minValidBucket) {
                state.buckets.delete(bucket);
                state.totalCount -= count;
            }
        }
    }
}
exports.SlidingWindowRateLimiter = SlidingWindowRateLimiter;
