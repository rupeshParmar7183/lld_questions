import { Symbols } from "./enum";
export class Player {
    playerId: string;
    playerSymbol: Symbols;

    constructor(playerId: string, playerSymbol: Symbols) {
        this.playerId = playerId;
        this.playerSymbol = playerSymbol;
    }
}