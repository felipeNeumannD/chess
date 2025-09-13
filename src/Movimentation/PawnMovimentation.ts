import { Movimentation } from "./Movimentation";

export class PawnMovimentation extends Movimentation {
  IsGoingToMove(): boolean {
    return this.isSameColumn() && this.isFrontalAdvance();
  }
  capture(): boolean {
    return this.isDiagonal() && this.isFrontalAdvance();
  }

  private isFrontalAdvance(): boolean {
    return (
      this.getPositionActualColumn() - this.getPositionSelectedColumn() <= 1
    );
  }
}
