import React, { useState } from "react";
import "./ChessBoard.css";
import { Coord } from "./Coord/Coord";
import { BoardSingleton } from "./BoardSingleton";
import { PlayerSingleton } from "../Player/PlayerSingleton";

const ChessBoard = () => {
  const board = BoardSingleton.getInstance();

  const [selected, setSelected] = useState<{ row: number; col: number } | null>(
    null
  );

  const handleClick = (row: number, col: number) => {
    const piece = board[row][col];

    if (selected) {
      const newBoard = board.map((r) => [...r]);
      const { row: selRow, col: selCol } = selected;
      const movingPiece = newBoard[selRow][selCol];

      if (
        movingPiece &&
        PlayerSingleton.getInstance().getColor() === movingPiece.getColor() &&
        movingPiece.move({ column: col, row: row })
      ) {
        newBoard[row][col] = movingPiece;
        newBoard[selRow][selCol] = null;
        BoardSingleton.setInstance(newBoard);
        PlayerSingleton.changePlayer();
      }

      setSelected(null);
    } else if (piece) {
      setSelected({ row, col });
    }
  };

  const squares = [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      squares.push(
        <Coord
          key={`${row}-${col}`}
          row={row}
          col={col}
          piece={piece}
          onClick={() => handleClick(row, col)}
        />
      );
    }
  }

  return (
    <div className="container">
      <div className="board">{squares}</div>
    </div>
  );
};

export default ChessBoard;
