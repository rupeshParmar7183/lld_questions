"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LRUCache = void 0;
const lru_node_1 = require("./lru_node");
class LRUCache {
    constructor(capicity) {
        this.keyMap = new Map();
        this.capacity = capicity;
        this.head = new lru_node_1.LRUNode(0, 0);
        this.tail = new lru_node_1.LRUNode(0, 0);
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    removeNode(node) {
        if (node === this.head || node === this.tail)
            return;
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    insetAtHead(node) {
        let temp = this.head.next;
        this.head.next = node;
        node.next = temp;
        node.prev = this.head;
        temp.prev = node;
    }
    get(key) {
        if (!this.keyMap.has(key))
            return -1;
        let node = this.keyMap.get(key);
        if (node.ttl < Date.now()) {
            this.removeNode(node);
            this.keyMap.delete(node.key);
            return -1;
        }
        this.removeNode(node);
        node.ttl = Date.now() + 60 * 1000;
        this.insetAtHead(node);
        return node.value;
    }
    put(key, value) {
        if (this.capacity <= 0)
            return;
        if (this.keyMap.has(key)) {
            let node = this.keyMap.get(key);
            if (node.ttl < Date.now()) {
                this.keyMap.delete(node.key);
                this.removeNode(node);
            }
            else {
                node.value = value;
                node.ttl = Date.now() + 60 * 1000;
                this.removeNode(node);
                this.insetAtHead(node);
                return;
            }
        }
        if (this.capacity <= this.keyMap.size) {
            let node = this.tail.prev;
            this.removeNode(node);
            this.keyMap.delete(node.key);
        }
        let node = new lru_node_1.LRUNode(key, value);
        this.insetAtHead(node);
        this.keyMap.set(key, node);
    }
}
exports.LRUCache = LRUCache;
