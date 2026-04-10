// import { RateLimiter } from "../interface";
// import { RateLimiterConfig } from "../ratelimiter_config";
// import { User } from "../user";

// export class FixedBucketRateLimiter implements RateLimiter{
//     config: RateLimiterConfig;
//     type: string = "Fixed Window";
//     fixedWindow: Map<string, {count:number,startTime:number}> = new Map();
//     constructor(config : RateLimiterConfig){
//         this.config = config;
//     }


//     isAllowed(user: User): boolean {
//         let state = this.fixedWindow.get(user.userId);
//         const now = Date.now();
//         if(!state){
//             state = {
//                 count: 0,
//                 startTime: now
//             }

//             this.fixedWindow.set(user.userId, state);
//         }

//         // check and update count
//         if (now - state.startTime >= this.config.windowSize) {
//             state.count = 0;
//             state.startTime = now;
//         }

//         if(state.count < this.config.maxRequest){
//             state.count += 1;
//             return true;
//         }

//         return false;
//     }
// }




import { RateLimiter } from "../interface";
import { RateLimiterConfig } from "../ratelimiter_config";
import { User } from "../user";


export class FixedBucketRateLimiter implements RateLimiter{
    config: RateLimiterConfig;
    type : string = "Fixed Window";
    fixedWindow : Map<string,{count:number,startTime:number}> = new Map();

    constructor(config : RateLimiterConfig){
        this.config = config;
    }


    isAllowed(user: User): boolean {
        let now = Date.now();
        let rateLimit = this.fixedWindow.get(user.userId);

        if(!rateLimit){
            rateLimit = {
                count : 0,
                startTime : now
            }
            this.fixedWindow.set(user.userId , rateLimit);
        }

        // refill if window passed
        this.refillRateLimiter(rateLimit,now);

        if(rateLimit.count < this.config.maxRequest){
            rateLimit.count += 1;
            return true;
        }

        return false;
    }

    private refillRateLimiter(rateLimit : {count: number,startTime:number}, now : number){
        let windowTime = this.config.windowSize * 1000;

        if( now  - rateLimit.startTime >= windowTime ){
            rateLimit.count = 0;
            rateLimit.startTime = now;
        }
    }

}