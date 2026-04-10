

import { Elevator } from "./elevator";
import { ElevatorController } from "./elevatorController";
import { Direction } from "./enum";

// 🚀 Create elevators
const elevators = [
    new Elevator(0),
    new Elevator(5),
];

// 🎮 Create controller
const controller = new ElevatorController(elevators);

// 📩 Add requests
controller.requestElevator(3, Direction.Up);
controller.requestElevator(7, Direction.Down);
controller.requestElevator(2, Direction.Up);

// ⏱️ Simulate system
for (let step = 0; step < 15; step++) {
    console.log(`\n--- Step ${step} ---`);

    controller.step();

    elevators.forEach((e, i) => {
        console.log(
            `Elevator ${i}: Floor=${e.getCurrentFloor()}, Direction=${e.getDirection()}`
        );
    });
}