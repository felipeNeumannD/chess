import { Color } from "../Piece/Piece";

export interface Player {
  otherPlayer: Player | undefined;
  getColor: () => Color;
}
