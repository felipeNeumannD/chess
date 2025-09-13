import { BishopMovimentation } from "../Movimentation/BishopMovimentation";
import { Coordinate, PieceCoord } from "../Movimentation/Movimentation";
import { Color, Piece } from "./Piece";

export class Bishop extends Piece {
  constructor(color: Color, actualPosition: Coordinate) {
    super({
      image: color != "white" ? "♝" : "♗",
      color: color,
      movimentation: new BishopMovimentation({
        actualPosition: actualPosition,
      }),
    });
  }
}
