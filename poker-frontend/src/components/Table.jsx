import React from "react";
import Seat from "./Seat";

/**
 * Props:
 * - seats: array of seat objects
 * - onSeatClick: function(id)
 * - pot: number
 */
export default function Table({ seats, onSeatClick, pot }) {
  return (
    <section className="table-area" aria-label="Poker Table Arena">
      <div className="poker-table" role="region" aria-label="Poker Table">
        <div className="seats" aria-hidden="false">
          {seats.map((seat) => (
            <Seat key={seat.id} seat={seat} onSeatClick={onSeatClick} />
          ))}
        </div>

        <div
          className="pot"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          💰 {pot}
        </div>
      </div>
    </section>
  );
}
