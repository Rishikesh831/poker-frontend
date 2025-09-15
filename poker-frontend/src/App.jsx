import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [seats, setSeats] = useState([
    { id: 1, player: null },
    { id: 2, player: null },
    { id: 3, player: null },
    { id: 4, player: null },
    { id: 5, player: null },
    { id: 6, player: null },
  ]);

  const [pot, setPot] = useState(0);

  const handleSeatClick = (id) => {
    setSeats((prev) =>
      prev.map((seat) =>
        seat.id === id && !seat.player
          ? { ...seat, player: { name: `Player ${id}`, chips: 1000 } }
          : seat
      )
    );
  };

  return (
    <div className="page">
      <header>
        <h1>Poker Variety</h1>
        <nav aria-label="Main">
          <a href="#">Home</a>
          <a href="#">Rules</a>
          <a href="#">Play</a>
        </nav>
      </header>

      <main role="main" aria-label="Poker Table Arena">
        <section className="table-area" aria-hidden="false">
          <div className="poker-table" role="region" aria-label="Poker Table">
            <div className="seats" aria-hidden="false">
              {seats.map((seat) => (
                <button
                  key={seat.id}
                  className={`seat s${seat.id}`}
                  aria-label={`Seat ${seat.id}`}
                  onClick={() => handleSeatClick(seat.id)}
                >
                  <div className="name">
                    {seat.player ? seat.player.name : `Seat ${seat.id}`}
                  </div>
                  <div className="chips">
                    {seat.player ? `💰 ${seat.player.chips}` : "-"}
                  </div>
                </button>
              ))}
            </div>

            <div
              className="pot"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              Pot: ${pot}
            </div>
          </div>
        </section>
      </main>

      <section className="controls" role="group" aria-label="Game Controls">
        <button className="control-btn" aria-disabled="true">
          Fold
        </button>
        <button className="control-btn" aria-disabled="true">
          Check
        </button>
        <button className="control-btn" aria-disabled="true">
          Call
        </button>
        <button className="control-btn" aria-disabled="true">
          Bet
        </button>
        <button className="control-btn" aria-disabled="true">
          Raise
        </button>
        <button className="control-btn" aria-disabled="true">
          All-in
        </button>
        <button className="control-btn" aria-disabled="true">
          Deal
        </button>

        <footer
          style={{
            marginTop: 14,
            textAlign: "center",
            color: "#94a3b8",
            fontSize: 13,
          }}
        >
          <div>Prototype — Frontend only</div>
        </footer>
      </section>
    </div>
  );
}