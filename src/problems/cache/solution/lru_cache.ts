import { LRUNode } from "./lru_node";

class LRUCache {
    private head: LRUNode;
    private tail: LRUNode;
    private capacity: number;
    private keyMap: Map<number, LRUNode> = new Map();

    constructor(capicity: number) {
        this.capacity = capicity;
        this.head = new LRUNode(0, 0);
        this.tail = new LRUNode(0, 0);
        this.head.next = this.tail;
        this.tail.prev = this.head;

    }


    private removeNode(node: LRUNode): void {
        if (node === this.head || node === this.tail) return;
        node.prev!.next = node.next;
        node.next!.prev = node.prev;
    }

    private insetAtHead(node: LRUNode): void {
        let temp: LRUNode = this.head.next!;
        this.head.next = node;
        node.next = temp;
        node.prev = this.head;
        temp.prev = node;
    }

    get(key: number) {
        if (!this.keyMap.has(key)) return -1;
        let node: LRUNode = this.keyMap.get(key)!;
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

    put(key: number, value: number) {

        if (this.capacity <= 0) return;
        if (this.keyMap.has(key)) {
            let node: LRUNode = this.keyMap.get(key)!;
            if (node.ttl < Date.now()) {
                this.keyMap.delete(node.key);
                this.removeNode(node);
            } else {
                node.value = value;
                node.ttl = Date.now() + 60 * 1000;
                this.removeNode(node);
                this.insetAtHead(node);
                return;
            }

        }
        if (this.capacity <= this.keyMap.size) {
            let node: LRUNode = this.tail.prev!;
            this.removeNode(node);
            this.keyMap.delete(node.key);
        }

        let node: LRUNode = new LRUNode(key, value);
        this.insetAtHead(node);
        this.keyMap.set(key, node);

    }
}


export { LRUCache }