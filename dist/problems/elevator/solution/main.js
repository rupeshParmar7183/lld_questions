"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const elevator_1 = require("./elevator");
const elevatorController_1 = require("./elevatorController");
const enum_1 = require("./enum");
// 🚀 Create elevators
const elevators = [
    new elevator_1.Elevator(0),
    new elevator_1.Elevator(5),
];
// 🎮 Create controller
const controller = new elevatorController_1.ElevatorController(elevators);
// 📩 Add requests
controller.requestElevator(3, enum_1.Direction.Up);
controller.requestElevator(7, enum_1.Direction.Down);
controller.requestElevator(2, enum_1.Direction.Up);
// ⏱️ Simulate system
for (let step = 0; step < 15; step++) {
    console.log(`\n--- Step ${step} ---`);
    controller.step();
    elevators.forEach((e, i) => {
        console.log(`Elevator ${i}: Floor=${e.getCurrentFloor()}, Direction=${e.getDirection()}`);
    });
}
