import { Movimentation } from "./Movimentation";

export class RookMovimentation extends Movimentation {
  IsGoingToMove(): boolean {
    return this.isSameColumn() || this.isSameRow();
  }
  capture(): boolean {
    return this.IsGoingToMove();
  }
}
