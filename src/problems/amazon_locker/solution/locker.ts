import { Size } from "./enum";
import { Compartment } from "./compartment";
import { AccessToken } from "./access_token";


class Locker {
    private compartments: Compartment[];
    private accessTokensMap: Map<string, AccessToken>; // AccessCode -> AccessToken

    constructor(compartments: Compartment[]) {
        this.compartments = compartments;
        this.accessTokensMap = new Map();
    }

    depositPackage(size: Size) : string | null {
        // Core logic
        // find an unoccupied compartment of the required size
        // open Compartments and mark it as occupied
        // generate an access token and store it in the map
        // return the access code to the user
        

        // Edge Cases
        // if no compartment is available, return null or throw an exception

        let compartmentToUse : Compartment | null = this.getAvailableCompartment(size);
        if(compartmentToUse === null){
            console.log(`No available compartment of size ${size}. Please try again later.`);
            return null;
        }
        compartmentToUse.markedOccupied();
        compartmentToUse.open();
        let accessToken : AccessToken = this.generateAccessToken(compartmentToUse);
        this.accessTokensMap.set(accessToken.getAccessCode() , accessToken);
        return accessToken.getAccessCode();
    }

    private getAvailableCompartment(size : Size) : Compartment | null {

        // scan all comparment scan and return first find with perfect size
        for(let comparment of this.compartments){
            if (comparment.getSize() === size && !comparment.isOccupied()) {
                return comparment;
            }
        }
        return null;
    }

    private generateAccessToken(compartment : Compartment) : AccessToken {
        // generate a unique access code, for simplicity we can use current timestamp and random number
        let accessCode = `AC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        return new AccessToken(accessCode, compartment, null);
    }

    retrievePackage(accessCode: string) : void {
        // look the code in access token
        if(!this.accessTokensMap.has(accessCode)){
            console.log("Access token is invalid. Please check the code and try again.");
            return;
        }

        let accessToken : AccessToken = this.accessTokensMap.get(accessCode)!;

        if(accessToken.isExpired()){
            console.log("Access token is expired. Please contact support.");
            return;
        }
        let comparment : Compartment = accessToken.getCompartment();
        comparment.open();
        comparment.markedUnoccupied();
        this.accessTokensMap.delete(accessCode);
    }

    openExpiredCompartments() : void {
        // scan all access tokens and check if any of them are expired
        // if expired, open the compartment and mark it as unoccupied
        // remove the access token from the map
        for(let [accessCode, accessToken] of this.accessTokensMap.entries()){
            if(accessToken.isExpired()){
                let comparment : Compartment = accessToken.getCompartment();
                comparment.open();
                comparment.markedUnoccupied();
                this.accessTokensMap.delete(accessCode);
            }
        }
    }
}


export { Locker }