import { Game } from "./game";
import { Player } from "./user";
import { Symbols } from "./enum";

const player1 = new Player("P1", Symbols.X);
const player2 = new Player("P2", Symbols.O);

const game = new Game(3, [player1, player2]);

game.playMove(0, 0);
game.playMove(0, 1);
game.playMove(1, 1);
game.playMove(0, 2);
game.playMove(2, 2); // P1 wins