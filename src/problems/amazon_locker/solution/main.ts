import { Locker } from "./locker";
import { Size } from "./enum";
import { Compartment } from "./compartment";


let comparment = new Compartment("C1", Size.Medium);
let comparment2 = new Compartment("C2", Size.Large);
let comparment3 = new Compartment("C3", Size.Small);
let locker = new Locker([comparment, comparment2, comparment3]);

let accessCode1 = locker.depositPackage(Size.Medium);
let accessCode2 = locker.depositPackage(Size.Large);
let accessCode3 = locker.depositPackage(Size.Small);
let accessCode4 = locker.depositPackage(Size.Medium); // This should return null as no medium compartment is available
console.log(`Access code for medium package: ${accessCode1}`);
console.log(`Access code for large package: ${accessCode2}`);
console.log(`Access code for small package: ${accessCode3}`);
console.log(`Access code for medium package (should be null): ${accessCode4}`);



locker.retrievePackage("1234"); // This should open the medium compartment
locker.retrievePackage(accessCode2!); // This should open the large compartment
locker.retrievePackage(accessCode3!); // This should open the small compartment
locker.retrievePackage(accessCode1!); // This should open the medium compartment again as it is now unoccupied after retrieval