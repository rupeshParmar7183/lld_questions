class LFUNode{
    key: number;
    value: number;
    prev: LFUNode | null;
    next: LFUNode | null;
    freq: number;

    constructor(key: number, value:number){
        this.key= key;
        this.value = value;
        this.prev = null;
        this.next = null;
        this.freq =1;
    }
}

export {LFUNode}