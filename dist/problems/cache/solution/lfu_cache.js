"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LFUCache = void 0;
const doublyLinkedList_1 = require("./doublyLinkedList");
const lfu_node_1 = require("./lfu_node");
class LFUCache {
    constructor(capacity) {
        this.keyMap = new Map();
        this.freqMap = new Map();
        this.capcity = capacity;
        this.minFreq = 1;
    }
    updateFreq(node) {
        let oldFreqList = this.freqMap.get(node.freq);
        oldFreqList.removeNode(node);
        if (oldFreqList.isEmpty() && node.freq === this.minFreq) {
            this.minFreq++;
        }
        node.freq++;
        let newFreqList;
        if (this.freqMap.has(node.freq)) {
            newFreqList = this.freqMap.get(node.freq);
        }
        else {
            newFreqList = new doublyLinkedList_1.DoublyLinkedList();
            this.freqMap.set(node.freq, newFreqList);
        }
        newFreqList.insertAtHead(node);
    }
    get(key) {
        if (!this.keyMap.has(key))
            return -1;
        let node = this.keyMap.get(key);
        this.updateFreq(node);
        return node.value;
    }
    put(key, value) {
        if (this.capcity <= 0)
            return;
        if (this.keyMap.has(key)) {
            let node = this.keyMap.get(key);
            node.value = value;
            this.updateFreq(node);
            return;
        }
        if (this.keyMap.size >= this.capcity) {
            let minFreqList = this.freqMap.get(this.minFreq);
            let removedNode = minFreqList?.removeLRU();
            if (removedNode) {
                this.keyMap.delete(removedNode.key);
            }
            if (minFreqList?.isEmpty()) {
                this.freqMap.delete(this.minFreq);
            }
        }
        let node = new lfu_node_1.LFUNode(key, value);
        let oneFreqList = this.freqMap.get(1);
        if (!oneFreqList) {
            oneFreqList = new doublyLinkedList_1.DoublyLinkedList();
            this.freqMap.set(1, oneFreqList);
        }
        this.keyMap.set(key, node);
        oneFreqList.insertAtHead(node);
        this.minFreq = 1;
    }
}
exports.LFUCache = LFUCache;
