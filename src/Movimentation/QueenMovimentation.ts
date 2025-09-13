import { Movimentation } from "./Movimentation";

export class QueenMovimentation extends Movimentation {
  IsGoingToMove(): boolean {
    return this.isDiagonal() || this.isSameColumn() || this.isSameRow();
  }

  capture(): boolean {
    return this.IsGoingToMove();
  }
}
