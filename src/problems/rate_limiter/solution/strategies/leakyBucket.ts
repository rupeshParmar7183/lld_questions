import { RateLimiter } from "../interface";
import { RateLimiterConfig } from "../ratelimiter_config";
import { User } from "../user";

export class LeakyBucketRateLimiter implements RateLimiter {
    config: RateLimiterConfig;
    type: string = "Leaky Bucket";

    bucket: Map<string, { currentWater: number; lastLeakTime: number }> = new Map();

    constructor(config: RateLimiterConfig) {
        this.config = config;
    }

    isAllowed(user: User): boolean {
        const now = Date.now();

        let state = this.bucket.get(user.userId);

        if (!state) {
            state = {
                currentWater: 0,
                lastLeakTime: now
            };
            this.bucket.set(user.userId, state);
        }

        this.leak(state, now);

        // try to add new request
        if (state.currentWater < this.config.maxRequest) {
            state.currentWater += 1;
            return true;
        }

        return false;
    }

    private leak(state: { currentWater: number; lastLeakTime: number }, now: number): void {
        const leakRate = this.config.maxRequest / this.config.windowSize; // requests per second

        const timeElapsed = (now - state.lastLeakTime) / 1000;

        if (timeElapsed <= 0) return;

        const leakedWater = Math.floor(leakRate * timeElapsed);

        if (leakedWater > 0) {
            state.currentWater = Math.max(0, state.currentWater - leakedWater);

            // precise time update (same concept as token bucket)
            state.lastLeakTime += (leakedWater / leakRate) * 1000;
        }
    }
}