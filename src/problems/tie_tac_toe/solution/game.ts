// Game.ts
import { GameBoard } from "./game_board";
import { Player } from "./user";
import { Symbols } from "./enum";

export class Game {
    private board: GameBoard;
    private players: Player[];
    private currentPlayerIndex: number;

    constructor(size: number, players: Player[]) {
        this.board = new GameBoard(size);
        this.players = players;
        this.currentPlayerIndex = 0;
    }

    playMove(row: number, col: number): void {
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