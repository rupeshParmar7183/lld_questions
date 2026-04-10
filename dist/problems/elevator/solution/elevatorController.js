"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElevatorController = void 0;
const enum_1 = require("./enum");
const request_1 = require("./request");
class ElevatorController {
    constructor(elevators) {
        this.elevators = elevators;
    }
    // 🚀 Entry point
    requestElevator(floor, direction) {
        const bestElevator = this.findBestElevator(floor, direction);
        if (!bestElevator)
            return false;
        bestElevator.addRequest(new request_1.Request(floor, direction === enum_1.Direction.Up
            ? enum_1.RequestType.PICKUP_UP
            : enum_1.RequestType.PICKUP_DOWN));
        return true;
    }
    // ⏱️ Simulation step
    step() {
        for (let elevator of this.elevators) {
            elevator.step();
        }
    }
    // 🧠 Core selection logic (PHASED)
    findBestElevator(floor, direction) {
        // 1️⃣ Already coming towards request
        let best = this.findComingElevator(floor, direction);
        if (best)
            return best;
        // 2️⃣ Nearest idle elevator
        best = this.findNearestIdleElevator(floor);
        if (best)
            return best;
        // 3️⃣ Turn-around elevator (least preferred)
        return this.findTurnAroundElevator(floor);
    }
    // 🥇 Priority 1
    findComingElevator(floor, direction) {
        let minDistance = Infinity;
        let best = null;
        for (let elevator of this.elevators) {
            const currDir = elevator.getDirection();
            const currFloor = elevator.getCurrentFloor();
            if (currDir !== direction)
                continue;
            const isAhead = direction === enum_1.Direction.Up
                ? floor >= currFloor
                : floor <= currFloor;
            if (!isAhead)
                continue;
            const dist = Math.abs(currFloor - floor);
            if (dist < minDistance) {
                minDistance = dist;
                best = elevator;
            }
        }
        return best;
    }
    // 🥈 Priority 2
    findNearestIdleElevator(floor) {
        let minDistance = Infinity;
        let best = null;
        for (let elevator of this.elevators) {
            if (elevator.getDirection() !== enum_1.Direction.Idel)
                continue;
            const dist = Math.abs(elevator.getCurrentFloor() - floor);
            if (dist < minDistance) {
                minDistance = dist;
                best = elevator;
            }
        }
        return best;
    }
    // 🥉 Priority 3
    findTurnAroundElevator(floor) {
        let minDistance = Infinity;
        let best = null;
        for (let elevator of this.elevators) {
            const currDir = elevator.getDirection();
            if (currDir === enum_1.Direction.Idel)
                continue;
            const dist = Math.abs(elevator.getCurrentFloor() - floor);
            // Penalty because it will serve later
            const cost = dist + 5;
            if (cost < minDistance) {
                minDistance = cost;
                best = elevator;
            }
        }
        return best;
    }
}
exports.ElevatorController = ElevatorController;
