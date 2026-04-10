class LRUNode {
    key: number;
    value: number;
    prev: LRUNode |  null;
    next: LRUNode | null;
    ttl : number;
    constructor(key:number,value:number){
        this.key = key;
        this.value = value;
        this.next = null;
        this.prev = null;
        let now : number = Date.now();
        this.ttl = now + 60 *1000;
    }
}


export {LRUNode}