import { Movimentation } from "./Movimentation";

export class KnightMovimentation extends Movimentation {
  IsGoingToMove(): boolean {
    const columnDifference = Math.abs(
      this.getPositionActualColumn() - this.getPositionSelectedColumn()
    );
    const rowDifference = Math.abs(
      this.getPositionActualRow() - this.getPositionSelectedRow()
    );

    const isColumnMain = columnDifference === 1 && rowDifference === 2;
    const isRowMain = columnDifference === 2 && rowDifference === 1;

    return isColumnMain || isRowMain;
  }
  capture(): boolean {
    return this.IsGoingToMove();
  }
}
