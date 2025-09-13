import { Coordinate } from "../Movimentation/Movimentation";
import { PawnMovimentation } from "../Movimentation/PawnMovimentation";
import { Color, Piece } from "./Piece";

export class Pawn extends Piece {
  constructor(color: Color, actualPosition: Coordinate) {
    super({
      image: color === "white" ? "♙" : "♟",
      color: color,
      movimentation: new PawnMovimentation({ actualPosition: actualPosition }),
    });
  }
}
