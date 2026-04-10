import {Compartment} from './compartment';


class AccessToken{
    private accessCode: string;
    private compartment: Compartment;
    private expiryTime: Date;

    constructor(accessCode: string, compartment: Compartment, expiryTime: Date | null) {
        this.accessCode = accessCode;
        this.compartment = compartment;
        let time =  new Date(); // 7 days from now
        time.setDate(time.getDate() + 7);
        this.expiryTime =  expiryTime  || time;
    }


    isExpired(): boolean {
        return new Date() > this.expiryTime;
     }

    getCompartment(): Compartment {
        return this.compartment;
    }

    getAccessCode(): string {
        return this.accessCode;
    }
}


export { AccessToken }