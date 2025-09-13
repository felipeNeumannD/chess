import { Movimentation } from "./Movimentation";

export class KingMovimentation extends Movimentation {
  IsGoingToMove(): boolean {
    const isReachable =
      Math.abs(
        this.getPositionActualColumn() - this.getPositionSelectedColumn()
      ) +
        Math.abs(this.getPositionActualRow() - this.getPositionSelectedRow()) <=
      2;

    return isReachable;
  }
  capture(): boolean {
    return this.IsGoingToMove();
  }
}
