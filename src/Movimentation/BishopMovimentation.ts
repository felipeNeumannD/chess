import { Movimentation } from "./Movimentation";

export class BishopMovimentation extends Movimentation {
  IsGoingToMove(): boolean {
    return this.isDiagonal();
  }
  capture(): boolean {
    return this.IsGoingToMove();
  }
}
