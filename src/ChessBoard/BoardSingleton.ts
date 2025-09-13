import { Bishop } from "../Piece/Bishop";
import { King } from "../Piece/King";
import { Knight } from "../Piece/Knight";
import { Pawn } from "../Piece/Pawn";
import { Piece } from "../Piece/Piece";
import { Queen } from "../Piece/Queen";
import { Rook } from "../Piece/Rook";

interface Iterator<T> {
  hasNext(): boolean;
  next(): T;
}

export class ChessBoardIterator implements Iterator<Piece | null> {
  private board: (Piece | null)[][];
  private row: number = 0;
  private col: number = 0;

  constructor(board: (Piece | null)[][]) {
    this.board = board;
  }

  public hasNext(): boolean {
    return this.row < 8 && this.col < 8;
  }

  public next(): Piece | null {
    if (!this.hasNext()) {
      return null;
    }

    const piece = this.board[this.row][this.col];

    this.col++;
    if (this.col >= 8) {
      this.col = 0;
      this.row++;
    }

    return piece;
  }
}

export class BoardSingleton {
  private static instance: (Piece | null)[][];

  private constructor() {}

  public static getInstance(): (Piece | null)[][] {
    if (!BoardSingleton.instance) {
      BoardSingleton.instance = [
        [
          new Rook("black", { column: 0, row: 0 }),
          new Knight("black", { column: 1, row: 0 }),
          new Bishop("black", { column: 2, row: 0 }),
          new Queen("black", { column: 3, row: 0 }),
          new King("black", { column: 4, row: 0 }),
          new Bishop("black", { column: 5, row: 0 }),
          new Knight("black", { column: 6, row: 0 }),
          new Rook("black", { column: 7, row: 0 }),
        ],
        [
          new Pawn("black", { column: 0, row: 1 }),
          new Pawn("black", { column: 1, row: 1 }),
          new Pawn("black", { column: 2, row: 1 }),
          new Pawn("black", { column: 3, row: 1 }),
          new Pawn("black", { column: 4, row: 1 }),
          new Pawn("black", { column: 5, row: 1 }),
          new Pawn("black", { column: 6, row: 1 }),
          new Pawn("black", { column: 7, row: 1 }),
        ],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [
          new Pawn("white", { column: 0, row: 6 }),
          new Pawn("white", { column: 1, row: 6 }),
          new Pawn("white", { column: 2, row: 6 }),
          new Pawn("white", { column: 3, row: 6 }),
          new Pawn("white", { column: 4, row: 6 }),
          new Pawn("white", { column: 5, row: 6 }),
          new Pawn("white", { column: 6, row: 6 }),
          new Pawn("white", { column: 7, row: 6 }),
        ],
        [
          new Rook("white", { column: 0, row: 7 }),
          new Knight("white", { column: 1, row: 7 }),
          new Bishop("white", { column: 2, row: 7 }),
          new Queen("white", { column: 3, row: 7 }),
          new King("white", { column: 4, row: 7 }),
          new Bishop("white", { column: 5, row: 7 }),
          new Knight("white", { column: 6, row: 7 }),
          new Rook("white", { column: 7, row: 7 }),
        ],
      ];
    }
    return BoardSingleton.instance;
  }

  public static setInstance(board: (Piece | null)[][]) {
    BoardSingleton.instance = board;
  }

  public createIterator(): ChessBoardIterator {
    return new ChessBoardIterator(BoardSingleton.instance);
  }
}
