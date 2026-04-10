import {UserTier} from "./enums";

class User{
    userId: string;
    tier : UserTier;

    constructor(userId:string, tier: UserTier){
        this.userId = userId;
        this.tier = tier;
    }
}


export { User};