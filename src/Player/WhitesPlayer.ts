import { Color } from "../Piece/Piece";
import { BlacksPlayer } from "./BlacksPlayer";
import { Player } from "./Player";

export class WhitesPlayer implements Player {
  otherPlayer: Player | undefined;

  getColor(): Color {
    return "white" as Color;
  }
}
