"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameBoard = void 0;
class GameBoard {
    constructor(size) {
        this.size = size;
        this.board = Array.from({ length: size }, () => Array(size).fill(''));
        this.rowCount = new Map();
        this.colCount = new Map();
        this.diagonalCount = new Map();
        this.antiDiagonalCount = new Map();
    }
    initIfNeeded(symbol) {
        if (!this.rowCount.has(symbol)) {
            this.rowCount.set(symbol, new Array(this.size).fill(0));
            this.colCount.set(symbol, new Array(this.size).fill(0));
            this.diagonalCount.set(symbol, 0);
            this.antiDiagonalCount.set(symbol, 0);
        }
    }
    makeMove(row, col, symbol) {
        // boundary check
        if (row < 0 || col < 0 || row >= this.size || col >= this.size) {
            return false;
        }
        // already filled
        if (this.board[row][col] !== '') {
            return false;
        }
        this.board[row][col] = symbol;
        this.initIfNeeded(symbol);
        // update counts
        const rowArr = this.rowCount.get(symbol);
        const colArr = this.colCount.get(symbol);
        rowArr[row]++;
        colArr[col]++;
        if (row === col) {
            this.diagonalCount.set(symbol, this.diagonalCount.get(symbol) + 1);
        }
        if (row + col === this.size - 1) {
            this.antiDiagonalCount.set(symbol, this.antiDiagonalCount.get(symbol) + 1);
        }
        return true;
    }
    hasWon(row, col, symbol) {
        const rowArr = this.rowCount.get(symbol);
        const colArr = this.colCount.get(symbol);
        if (rowArr[row] === this.size)
            return true;
        if (colArr[col] === this.size)
            return true;
        if (row === col && this.diagonalCount.get(symbol) === this.size)
            return true;
        if (row + col === this.size - 1 && this.antiDiagonalCount.get(symbol) === this.size)
            return true;
        return false;
    }
    isFull() {
        return this.board.every(row => row.every(cell => cell !== ''));
    }
    printBoard() {
        console.log(this.board.map(row => row.join(" | ")).join("\n"));
    }
}
exports.GameBoard = GameBoard;
