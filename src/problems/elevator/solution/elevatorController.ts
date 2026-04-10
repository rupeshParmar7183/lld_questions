import { Elevator } from "./elevator";
import { Direction, RequestType } from "./enum";
import { Request } from "./request";

class ElevatorController {
    private elevators: Elevator[];

    constructor(elevators: Elevator[]) {
        this.elevators = elevators;
    }

    // 🚀 Entry point
    requestElevator(floor: number, direction: Direction): boolean {
        const bestElevator = this.findBestElevator(floor, direction);

        if (!bestElevator) return false;

        bestElevator.addRequest(
            new Request(
                floor,
                direction === Direction.Up
                    ? RequestType.PICKUP_UP
                    : RequestType.PICKUP_DOWN
            )
        );

        return true;
    }

    // ⏱️ Simulation step
    step(): void {
        for (let elevator of this.elevators) {
            elevator.step();
        }
    }

    // 🧠 Core selection logic (PHASED)
    private findBestElevator(floor: number, direction: Direction): Elevator | null {
        
        // 1️⃣ Already coming towards request
        let best = this.findComingElevator(floor, direction);
        if (best) return best;

        // 2️⃣ Nearest idle elevator
        best = this.findNearestIdleElevator(floor);
        if (best) return best;

        // 3️⃣ Turn-around elevator (least preferred)
        return this.findTurnAroundElevator(floor);
    }

    // 🥇 Priority 1
    private findComingElevator(floor: number, direction: Direction): Elevator | null {
        let minDistance = Infinity;
        let best: Elevator | null = null;

        for (let elevator of this.elevators) {
            const currDir = elevator.getDirection();
            const currFloor = elevator.getCurrentFloor();

            if (currDir !== direction) continue;

            const isAhead =
                direction === Direction.Up
                    ? floor >= currFloor
                    : floor <= currFloor;

            if (!isAhead) continue;

            const dist = Math.abs(currFloor - floor);

            if (dist < minDistance) {
                minDistance = dist;
                best = elevator;
            }
        }

        return best;
    }

    // 🥈 Priority 2
    private findNearestIdleElevator(floor: number): Elevator | null {
        let minDistance = Infinity;
        let best: Elevator | null = null;

        for (let elevator of this.elevators) {
            if (elevator.getDirection() !== Direction.Idel) continue;

            const dist = Math.abs(elevator.getCurrentFloor() - floor);

            if (dist < minDistance) {
                minDistance = dist;
                best = elevator;
            }
        }

        return best;
    }

    // 🥉 Priority 3
    private findTurnAroundElevator(floor: number): Elevator | null {
        let minDistance = Infinity;
        let best: Elevator | null = null;

        for (let elevator of this.elevators) {
            const currDir = elevator.getDirection();

            if (currDir === Direction.Idel) continue;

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

export { ElevatorController };