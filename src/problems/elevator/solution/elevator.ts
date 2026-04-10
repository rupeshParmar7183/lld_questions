import { Direction, RequestType } from "./enum";
import { Request } from "./request";

class Elevator {
    private currentFloor: number;
    private direction: Direction;
    private upRequests: number[];
    private downRequests: number[];

    constructor(floor: number) {
        this.currentFloor = floor;
        this.direction = Direction.Idel;
        this.upRequests = [];
        this.downRequests = [];
    }

    addRequest(request: Request): void {
        const floor = request.getFloor();

        if (floor === this.currentFloor) return;

        if (floor > this.currentFloor) {
            this.upRequests.push(floor);
            this.upRequests.sort((a, b) => a - b); // ascending
        } else {
            this.downRequests.push(floor);
            this.downRequests.sort((a, b) => b - a); // descending
        }

        // If idle → decide direction
        if (this.direction === Direction.Idel) {
            this.direction = floor > this.currentFloor ? Direction.Up : Direction.Down;
        }
    }

    step(): void {
        // No requests
        if (this.upRequests.length === 0 && this.downRequests.length === 0) {
            this.direction = Direction.Idel;
            return;
        }

        if (this.direction === Direction.Up) {
            this.processUp();
        } else if (this.direction === Direction.Down) {
            this.processDown();
        }
    }

    private processUp(): void {
        // Stop if request exists
        if (this.upRequests.includes(this.currentFloor)) {
            this.upRequests = this.upRequests.filter(f => f !== this.currentFloor);
            this.stop();
            return;
        }

        // Move UP if requests exist
        if (this.upRequests.length > 0) {
            this.currentFloor++;
        } else {
            // Switch direction
            this.direction = Direction.Down;
        }
    }

    private processDown(): void {
        if (this.downRequests.includes(this.currentFloor)) {
            this.downRequests = this.downRequests.filter(f => f !== this.currentFloor);
            this.stop();
            return;
        }

        if (this.downRequests.length > 0) {
            this.currentFloor--;
        } else {
            this.direction = Direction.Up;
        }
    }

    private stop(): void {
        // simulate door open
        console.log(`Stopping at floor ${this.currentFloor}`);
    }

    getCurrentFloor(): number {
        return this.currentFloor;
    }

    getDirection(): Direction {
        return this.direction;
    }
}

export { Elevator };