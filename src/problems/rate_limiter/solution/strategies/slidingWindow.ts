// import { RateLimiter } from "../interface";
// import { RateLimiterConfig } from "../ratelimiter_config";
// import { User } from "../user";

import { RateLimiter } from "../interface";
import { RateLimiterConfig } from "../ratelimiter_config";
import { User } from "../user";

// export class SlidingWindowRateLimiter implements RateLimiter{
//     config: RateLimiterConfig;
//     type: string = "Sliding Window";
//     slidingWindow: Map<string,number[]> = new Map();
//     constructor(config:RateLimiterConfig){
//         this.config = config;
//     }

//     isAllowed(user: User): boolean {
//         const now = Date.now();
//         let state = this.slidingWindow.get(user.userId);
//         if(!state){
//             state = [];
//             this.slidingWindow.set(user.userId,state);
//         }

//         while(state.length > 0 && now - state[0] >= this.config.windowSize*1000){
//             state.shift();
//         }

//         if(state.length < this.config.maxRequest){
//             state.push(now);
//             return true;
//         }
//         return false;
//     }
// }


type BucketState = {
    buckets: Map<number, number>; // bucket -> count
    totalCount: number;           // total requests in current window
};

export class SlidingWindowRateLimiter implements RateLimiter{
    config: RateLimiterConfig;
    type : string = "Sliding Window";
    private store: Map<string, BucketState> = new Map();
    // 🔥 fixed number of buckets
    private BUCKET_COUNT = 10;

    constructor(config : RateLimiterConfig){
        this.config = config;
    }

    isAllowed(user: User): boolean {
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

    private cleanup(state: BucketState, currentBucket: number) {
        const minValidBucket = currentBucket - this.BUCKET_COUNT;

        for (const [bucket, count] of state.buckets) {
            if (bucket <= minValidBucket) {
                state.buckets.delete(bucket);
                state.totalCount -= count;
            }
        }
    }

}