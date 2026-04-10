import { DoublyLinkedList } from "./doublyLinkedList";
import { LFUNode } from "./lfu_node";

class LFUCache{
    keyMap : Map<number,LFUNode> = new Map();
    freqMap : Map<number,DoublyLinkedList> =  new Map();
    minFreq : number;
    capcity: number;
    constructor(capacity:number){
        this.capcity = capacity;
        this.minFreq =1;
    }


    updateFreq(node: LFUNode){
        let oldFreqList : DoublyLinkedList = this.freqMap.get(node.freq)!;
        oldFreqList.removeNode(node);
        if(oldFreqList.isEmpty() && node.freq === this.minFreq){
            this.minFreq++;
        }
        node.freq++;
        let newFreqList : DoublyLinkedList;
        if(this.freqMap.has(node.freq)){
            newFreqList = this.freqMap.get(node.freq)!;
        } else {
            newFreqList = new DoublyLinkedList();
            this.freqMap.set(node.freq,newFreqList);
        }
        newFreqList.insertAtHead(node);

    }
    get(key:number){
        if(!this.keyMap.has(key))return-1;
        let node : LFUNode = this.keyMap.get(key)!;
        this.updateFreq(node);
        return node.value;
    }


    put(key:number, value:number){

        if(this.capcity <= 0)return;
        if(this.keyMap.has(key)){
            let node : LFUNode = this.keyMap.get(key)!;
            node.value = value;
            this.updateFreq(node);
            return;
        }

        if(this.keyMap.size >= this.capcity){
            let minFreqList = this.freqMap.get(this.minFreq);
            
            let removedNode = minFreqList?.removeLRU();
            if(removedNode){
                this.keyMap.delete(removedNode.key);
            }
            
            if(minFreqList?.isEmpty()){
                this.freqMap.delete(this.minFreq);
            }
        }

        let node: LFUNode=  new LFUNode(key,value);
        let oneFreqList = this.freqMap.get(1);
        if(!oneFreqList){
            oneFreqList = new DoublyLinkedList();
            this.freqMap.set(1,oneFreqList);
        }
        this.keyMap.set(key,node);
        oneFreqList.insertAtHead(node);
        this.minFreq = 1;
    }


}


export {LFUCache}