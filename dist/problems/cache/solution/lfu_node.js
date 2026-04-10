"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LFUNode = void 0;
class LFUNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
        this.freq = 1;
    }
}
exports.LFUNode = LFUNode;
