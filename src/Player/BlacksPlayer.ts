import { Color } from "../Piece/Piece";
import { Player } from "./Player";

export class BlacksPlayer implements Player {
  otherPlayer: Player | undefined;

  getColor(): Color {
    return "black" as Color;
  }
}
