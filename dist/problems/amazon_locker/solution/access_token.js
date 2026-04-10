"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessToken = void 0;
class AccessToken {
    constructor(accessCode, compartment, expiryTime) {
        this.accessCode = accessCode;
        this.compartment = compartment;
        let time = new Date(); // 7 days from now
        time.setDate(time.getDate() + 7);
        this.expiryTime = expiryTime || time;
    }
    isExpired() {
        return new Date() > this.expiryTime;
    }
    getCompartment() {
        return this.compartment;
    }
    getAccessCode() {
        return this.accessCode;
    }
}
exports.AccessToken = AccessToken;
