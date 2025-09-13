import { PieceObserver } from "../Movimentation/CheckObserver";
import { Coordinate, Movimentation } from "../Movimentation/Movimentation";
export type Color = "black" | "white";

type PieceProps = {
  image: string;
  color: Color;
  movimentation: Movimentation;
};

export abstract class Piece {
  protected image: string;
  protected color: Color;
  protected movimentation: Movimentation;

  constructor(pieceProps: PieceProps) {
    this.image = pieceProps.image;
    this.color = pieceProps.color;
    this.movimentation = pieceProps.movimentation;
  }
  update(piece: Piece): void {
    throw new Error("Method not implemented.");
  }

  public getImage(): string {
    return this.image;
  }

  public getColor() {
    return this.color;
  }

  public move(selectedPosition: Coordinate): boolean {
    return this.movimentation.move(selectedPosition);
  }
}
