"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoublyLinkedList = void 0;
const lfu_node_1 = require("./lfu_node");
class DoublyLinkedList {
    constructor() {
        this.head = new lfu_node_1.LFUNode(0, 0);
        this.tail = new lfu_node_1.LFUNode(0, 0);
        this.head.next = this.tail;
        this.tail.prev = this.head;
        this.size = 0;
    }
    removeNode(node) {
        if (node === this.tail)
            return;
        node.next.prev = node.prev;
        node.prev.next = node.next;
        this.size--;
    }
    insertAtHead(node) {
        let temp = this.head.next;
        this.head.next = node;
        node.next = temp;
        node.prev = this.head;
        temp.prev = node;
        this.size++;
    }
    removeLRU() {
        let node = this.tail.prev;
        this.removeNode(node);
        return node;
    }
    isEmpty() {
        return this.size === 0;
    }
}
exports.DoublyLinkedList = DoublyLinkedList;
