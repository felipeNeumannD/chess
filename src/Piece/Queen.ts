import { Coordinate } from "../Movimentation/Movimentation";
import { QueenMovimentation } from "../Movimentation/QueenMovimentation";
import { Color, Piece } from "./Piece";

export class Queen extends Piece {
  constructor(color: Color, actualPosition: Coordinate) {
    super({
      image: color === "white" ? "♕" : "♛",
      color: color,
      movimentation: new QueenMovimentation({ actualPosition: actualPosition }),
    });
  }
}
