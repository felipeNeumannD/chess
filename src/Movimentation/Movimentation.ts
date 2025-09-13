import { BoardSingleton } from "../ChessBoard/BoardSingleton";
import { Piece } from "../Piece/Piece";
import { PlayerSingleton } from "../Player/PlayerSingleton";

export type PieceCoord = {
  actualPosition: Coordinate;
};

export type Coordinate = {
  column: number;
  row: number;
};

export abstract class Movimentation {
  protected coords: PieceCoord;
  protected selectedPosition: Coordinate | undefined;

  constructor(coords: PieceCoord) {
    this.coords = coords;
  }

  protected abstract IsGoingToMove(): boolean;
  public abstract capture(): boolean;

  private isSelected(): boolean {
    return !!this.selectedPosition;
  }

  protected getPositionActualColumn(): number {
    return this.coords.actualPosition.column;
  }

  protected getPositionActualRow(): number {
    return this.coords.actualPosition.row;
  }

  protected getPositionSelectedColumn(): number {
    return this.isSelected() ? this.selectedPosition?.column! : 0;
  }

  protected getPositionSelectedRow(): number {
    return this.isSelected() ? this.selectedPosition?.row! : 0;
  }

  protected isSameColumn(): boolean {
    return this.getPositionActualColumn() === this.getPositionSelectedColumn();
  }

  protected isSameRow(): boolean {
    return this.getPositionActualRow() === this.getPositionSelectedRow();
  }

  protected isDiagonal(): boolean {
    const colDiff = Math.abs(
      this.getPositionActualColumn() - this.getPositionSelectedColumn()
    );
    const rowDiff = Math.abs(
      this.getPositionActualRow() - this.getPositionSelectedRow()
    );
    return colDiff === rowDiff;
  }

  public move(selectedPosition: Coordinate): boolean {
    this.selectedPosition = selectedPosition;

    let isGoing;

    const a = BoardSingleton.getInstance();

    if (
      !!BoardSingleton.getInstance()[selectedPosition.row][
        selectedPosition.column
      ]
    ) {
      isGoing = this.capture();
    } else {
      isGoing = this.IsGoingToMove();
    }

    if (isGoing) {
      this.coords = { actualPosition: selectedPosition };
    }

    return isGoing;
  }

  public getCoordsMoving() {
    return this.coords;
  }
}
