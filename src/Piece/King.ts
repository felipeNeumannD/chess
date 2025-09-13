import { KingMovimentation } from "../Movimentation/KingMovimentation";
import { Coordinate } from "../Movimentation/Movimentation";
import { Color, Piece } from "./Piece";

export class King extends Piece {
  constructor(color: Color, actualPosition: Coordinate) {
    super({
      image: color != "white" ? "♚" : "♔",
      color: color,
      movimentation: new KingMovimentation({ actualPosition: actualPosition }),
    });
  }
}
