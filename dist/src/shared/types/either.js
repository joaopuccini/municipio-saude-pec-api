"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Right = exports.Left = void 0;
exports.left = left;
exports.right = right;
class Left {
    _error;
    constructor(error) {
        this._error = error;
    }
    get error() {
        return this._error;
    }
    isLeft() {
        return true;
    }
    isRight() {
        return false;
    }
    belongsToAnyOf(errorPrototypes) {
        return errorPrototypes.has(Object.getPrototypeOf(this._error));
    }
}
exports.Left = Left;
class Right {
    _success;
    constructor(success) {
        this._success = success;
    }
    get success() {
        return this._success;
    }
    isLeft() {
        return false;
    }
    isRight() {
        return true;
    }
}
exports.Right = Right;
function left(error) {
    return new Left(error);
}
function right(success) {
    return new Right(success);
}
//# sourceMappingURL=either.js.map