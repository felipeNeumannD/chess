import React, { FC } from "react";
import { Piece } from "../../Piece/Piece";
import "./Coord.css";

interface CoordProps {
  row: number;
  col: number;
  piece: Piece | null;
  onClick: (row: number, col: number) => void;
}

export const Coord: FC<CoordProps> = ({ row, col, piece, onClick }) => {
  const isWhite = (row + col) % 2 === 0;

  return (
    <div
      className={`square ${isWhite ? "white" : "black"}`}
      onClick={() => onClick(row, col)}
    >
      {piece && <span className="piece">{piece.getImage()}</span>}
    </div>
  );
};
