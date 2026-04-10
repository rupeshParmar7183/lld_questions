"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LRUNode = void 0;
class LRUNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
        this.prev = null;
        let now = Date.now();
        this.ttl = now + 60 * 1000;
    }
}
exports.LRUNode = LRUNode;
