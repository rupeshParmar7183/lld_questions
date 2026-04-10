import { Size } from "./enum";

class Compartment{
    private id: string;
    private size: Size;
    private occupied: boolean;

    constructor(id: string, size: Size) {
        this.id = id;
        this.size = size;
        this.occupied = false;
    }

    getSize(): Size { 
        return this.size;
    }
    isOccupied(): boolean { 
        return this.occupied;
    }
    markedOccupied(): void { 
        this.occupied = true;
    }
    markedUnoccupied(): void { 
        this.occupied = false;
    }
    open(): void {  
         console.log(`Compartment ${this.id} is open.`);
     }
}



export { Compartment }