"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const locker_1 = require("./locker");
const enum_1 = require("./enum");
const compartment_1 = require("./compartment");
let comparment = new compartment_1.Compartment("C1", enum_1.Size.Medium);
let comparment2 = new compartment_1.Compartment("C2", enum_1.Size.Large);
let comparment3 = new compartment_1.Compartment("C3", enum_1.Size.Small);
let locker = new locker_1.Locker([comparment, comparment2, comparment3]);
let accessCode1 = locker.depositPackage(enum_1.Size.Medium);
let accessCode2 = locker.depositPackage(enum_1.Size.Large);
let accessCode3 = locker.depositPackage(enum_1.Size.Small);
let accessCode4 = locker.depositPackage(enum_1.Size.Medium); // This should return null as no medium compartment is available
console.log(`Access code for medium package: ${accessCode1}`);
console.log(`Access code for large package: ${accessCode2}`);
console.log(`Access code for small package: ${accessCode3}`);
console.log(`Access code for medium package (should be null): ${accessCode4}`);
locker.retrievePackage("1234"); // This should open the medium compartment
locker.retrievePackage(accessCode2); // This should open the large compartment
locker.retrievePackage(accessCode3); // This should open the small compartment
locker.retrievePackage(accessCode1); // This should open the medium compartment again as it is now unoccupied after retrieval
