
class RateLimiterConfig{
    maxRequest: number;
    windowSize: number;
    constructor(maxRequest : number ,windowSize : number){
        this.maxRequest = maxRequest;
        this.windowSize = windowSize;
    }
}


export {RateLimiterConfig}