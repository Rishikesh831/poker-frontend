import React, { useState } from "react";
import Seat from "./Seat";

/**
 * Props:
 * - onBet: function(seatId, amount)
 *
 * This simple control panel includes a small input for bet amount.
 * For now, demo "Bet" will target Seat 1 by default (you can change it later).
 * 
 */

const Table() => {
    const [players, setPlayers] = useState([
        { id : 1, name: "null", chips: 0},
        { id : 2, name: "null", chips: 0},
        { id : 3, name: "null", chips: 0},
        { id : 4, name: "null", chips: 0},
        ]);
    }

export default function Controls({ onBet }) {
  const [amount, setAmount] = useState(100);
  const targetSeat = 1; // demo: seat to act from; later you'll wire active seat

  return (
    <section className="controls" role="group" aria-label="Game Controls">
      <button className="btn fold" type="button" aria-disabled="true">Fold</button>

      <button className="btn call" type="button" aria-disabled="true">Call</button>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value || 0))}
          min="1"
          style={{
            width: 100,
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.02)",
            color: "#fff",
            fontWeight: 700,
          }}
        />
        <button
          className="btn bet"
          type="button"
          onClick={() => onBet(targetSeat, Math.max(1, amount))}
        >
          Bet
        </button>
      </div>
    </section>
  );
}
