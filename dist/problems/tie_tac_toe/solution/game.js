"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
// Game.ts
const game_board_1 = require("./game_board");
class Game {
    constructor(size, players) {
        this.board = new game_board_1.GameBoard(size);
        this.players = players;
        this.currentPlayerIndex = 0;
    }
    playMove(row, col) {
        const currentPlayer = this.players[this.currentPlayerIndex];
        const success = this.board.makeMove(row, col, currentPlayer.playerSymbol);
        if (!success) {
            console.log("Invalid move, try again.");
            return;
        }
        // print board (optional)
        this.board.printBoard();
        console.log("----------");
        // check win (O(1))
        if (this.board.hasWon(row, col, currentPlayer.playerSymbol)) {
            console.log(`🎉 Player ${currentPlayer.playerId} wins!`);
            return;
        }
        // check draw
        if (this.board.isFull()) {
            console.log("Game Draw!");
            return;
        }
        // switch turn
        this.currentPlayerIndex =
            (this.currentPlayerIndex + 1) % this.players.length;
    }
}
exports.Game = Game;
