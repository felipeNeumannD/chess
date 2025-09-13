import { KnightMovimentation } from "../Movimentation/KnightMovimentation";
import { Coordinate } from "../Movimentation/Movimentation";
import { Color, Piece } from "./Piece";

export class Knight extends Piece {
  constructor(color: Color, actualPosition: Coordinate) {
    super({
      image: color != "white" ? "♞" : "♘",
      color: color,
      movimentation: new KnightMovimentation({
        actualPosition: actualPosition,
      }),
    });
  }
}
