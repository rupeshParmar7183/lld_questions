"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Compartment = void 0;
class Compartment {
    constructor(id, size) {
        this.id = id;
        this.size = size;
        this.occupied = false;
    }
    getSize() {
        return this.size;
    }
    isOccupied() {
        return this.occupied;
    }
    markedOccupied() {
        this.occupied = true;
    }
    markedUnoccupied() {
        this.occupied = false;
    }
    open() {
        console.log(`Compartment ${this.id} is open.`);
    }
}
exports.Compartment = Compartment;
