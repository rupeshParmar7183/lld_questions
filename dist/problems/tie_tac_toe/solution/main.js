"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const game_1 = require("./game");
const user_1 = require("./user");
const enum_1 = require("./enum");
const player1 = new user_1.Player("P1", enum_1.Symbols.X);
const player2 = new user_1.Player("P2", enum_1.Symbols.O);
const game = new game_1.Game(3, [player1, player2]);
game.playMove(0, 0);
game.playMove(0, 1);
game.playMove(1, 1);
game.playMove(0, 2);
game.playMove(2, 2); // P1 wins
