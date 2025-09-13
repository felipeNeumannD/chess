import { Coordinate } from "../Movimentation/Movimentation";
import { RookMovimentation } from "../Movimentation/RookMovimentation";
import { Color, Piece } from "./Piece";

export class Rook extends Piece {
  constructor(color: Color, actualPosition: Coordinate) {
    super({
      image: color === "white" ? "♖" : "♜",
      color: color,
      movimentation: new RookMovimentation({ actualPosition: actualPosition }),
    });
  }
}
