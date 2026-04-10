"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestType = exports.Direction = void 0;
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Idel"] = 2] = "Idel";
})(Direction || (exports.Direction = Direction = {}));
var RequestType;
(function (RequestType) {
    RequestType[RequestType["PICKUP_UP"] = 0] = "PICKUP_UP";
    RequestType[RequestType["PICKUP_DOWN"] = 1] = "PICKUP_DOWN";
    RequestType[RequestType["DESTINATION"] = 2] = "DESTINATION";
})(RequestType || (exports.RequestType = RequestType = {}));
