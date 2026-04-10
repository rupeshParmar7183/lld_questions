"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Request = void 0;
class Request {
    constructor(floor, requestType) {
        this.floor = floor;
        this.requestType = requestType;
    }
    getFloor() {
        return this.floor;
    }
    getRequestType() {
        return this.requestType;
    }
}
exports.Request = Request;
