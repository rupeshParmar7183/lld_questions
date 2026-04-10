"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Locker = void 0;
const access_token_1 = require("./access_token");
class Locker {
    constructor(compartments) {
        this.compartments = compartments;
        this.accessTokensMap = new Map();
    }
    depositPackage(size) {
        // Core logic
        // find an unoccupied compartment of the required size
        // open Compartments and mark it as occupied
        // generate an access token and store it in the map
        // return the access code to the user
        // Edge Cases
        // if no compartment is available, return null or throw an exception
        let compartmentToUse = this.getAvailableCompartment(size);
        if (compartmentToUse === null) {
            console.log(`No available compartment of size ${size}. Please try again later.`);
            return null;
        }
        compartmentToUse.markedOccupied();
        compartmentToUse.open();
        let accessToken = this.generateAccessToken(compartmentToUse);
        this.accessTokensMap.set(accessToken.getAccessCode(), accessToken);
        return accessToken.getAccessCode();
    }
    getAvailableCompartment(size) {
        // scan all comparment scan and return first find with perfect size
        for (let comparment of this.compartments) {
            if (comparment.getSize() === size && !comparment.isOccupied()) {
                return comparment;
            }
        }
        return null;
    }
    generateAccessToken(compartment) {
        // generate a unique access code, for simplicity we can use current timestamp and random number
        let accessCode = `AC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        return new access_token_1.AccessToken(accessCode, compartment, null);
    }
    retrievePackage(accessCode) {
        // look the code in access token
        if (!this.accessTokensMap.has(accessCode)) {
            console.log("Access token is invalid. Please check the code and try again.");
            return;
        }
        let accessToken = this.accessTokensMap.get(accessCode);
        if (accessToken.isExpired()) {
            console.log("Access token is expired. Please contact support.");
            return;
        }
        let comparment = accessToken.getCompartment();
        comparment.open();
        comparment.markedUnoccupied();
        this.accessTokensMap.delete(accessCode);
    }
    openExpiredCompartments() {
        // scan all access tokens and check if any of them are expired
        // if expired, open the compartment and mark it as unoccupied
        // remove the access token from the map
        for (let [accessCode, accessToken] of this.accessTokensMap.entries()) {
            if (accessToken.isExpired()) {
                let comparment = accessToken.getCompartment();
                comparment.open();
                comparment.markedUnoccupied();
                this.accessTokensMap.delete(accessCode);
            }
        }
    }
}
exports.Locker = Locker;
