import { LFUNode } from "./lfu_node";

class DoublyLinkedList{
    head : LFUNode;
    tail : LFUNode;
    size: number;
    constructor(){
        this.head = new LFUNode(0,0);
        this.tail = new LFUNode(0,0);
        this.head.next = this.tail;
        this.tail.prev = this.head;
        this.size = 0;
    }

    removeNode(node : LFUNode){
        if(node === this.tail)return;
        node.next!.prev = node.prev;
        node.prev!.next = node.next;
        this.size--;
    }


    insertAtHead(node: LFUNode){
        let temp = this.head.next;
        this.head.next = node;
        node.next = temp;
        node.prev = this.head;
        temp!.prev = node;
        this.size++;
    }

    removeLRU() : LFUNode{
        let node = this.tail.prev!;
        this.removeNode(node);
        return node;
    }

    isEmpty(){
        return this.size === 0;
    }
}


export {DoublyLinkedList}