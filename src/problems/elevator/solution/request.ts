import { RequestType } from "./enum";
class Request{
    private floor : number;
    private requestType : RequestType;

    constructor(floor : number , requestType : RequestType){
        this.floor = floor;
        this.requestType = requestType;
    }

    getFloor(){
        return this.floor;
    }

    getRequestType(){
        return this.requestType;
    }
}

export {Request}