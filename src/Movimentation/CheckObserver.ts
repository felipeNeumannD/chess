import { Piece } from "../Piece/Piece";

export interface PieceObserver {
  update(piece: Piece): void;
}

interface Subject {
  addObserver(o: PieceObserver): void;
  removeObserver(o: PieceObserver): void;
  notifyObservers(piece: Piece): void;
}

class CheckSubject implements Subject {
  private observers: PieceObserver[] = [];

  addObserver(o: PieceObserver): void {
    this.observers.push(o);
  }

  removeObserver(o: PieceObserver): void {
    this.observers = this.observers.filter((obs) => obs !== o);
  }

  notifyObservers(piece: Piece): void {
    this.observers.forEach((o) => o.update(piece));
  }
}
