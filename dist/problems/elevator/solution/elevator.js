"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Elevator = void 0;
const enum_1 = require("./enum");
class Elevator {
    constructor(floor) {
        this.currentFloor = floor;
        this.direction = enum_1.Direction.Idel;
        this.upRequests = [];
        this.downRequests = [];
    }
    addRequest(request) {
        const floor = request.getFloor();
        if (floor === this.currentFloor)
            return;
        if (floor > this.currentFloor) {
            this.upRequests.push(floor);
            this.upRequests.sort((a, b) => a - b); // ascending
        }
        else {
            this.downRequests.push(floor);
            this.downRequests.sort((a, b) => b - a); // descending
        }
        // If idle → decide direction
        if (this.direction === enum_1.Direction.Idel) {
            this.direction = floor > this.currentFloor ? enum_1.Direction.Up : enum_1.Direction.Down;
        }
    }
    step() {
        // No requests
        if (this.upRequests.length === 0 && this.downRequests.length === 0) {
            this.direction = enum_1.Direction.Idel;
            return;
        }
        if (this.direction === enum_1.Direction.Up) {
            this.processUp();
        }
        else if (this.direction === enum_1.Direction.Down) {
            this.processDown();
        }
    }
    processUp() {
        // Stop if request exists
        if (this.upRequests.includes(this.currentFloor)) {
            this.upRequests = this.upRequests.filter(f => f !== this.currentFloor);
            this.stop();
            return;
        }
        // Move UP if requests exist
        if (this.upRequests.length > 0) {
            this.currentFloor++;
        }
        else {
            // Switch direction
            this.direction = enum_1.Direction.Down;
        }
    }
    processDown() {
        if (this.downRequests.includes(this.currentFloor)) {
            this.downRequests = this.downRequests.filter(f => f !== this.currentFloor);
            this.stop();
            return;
        }
        if (this.downRequests.length > 0) {
            this.currentFloor--;
        }
        else {
            this.direction = enum_1.Direction.Up;
        }
    }
    stop() {
        // simulate door open
        console.log(`Stopping at floor ${this.currentFloor}`);
    }
    getCurrentFloor() {
        return this.currentFloor;
    }
    getDirection() {
        return this.direction;
    }
}
exports.Elevator = Elevator;
