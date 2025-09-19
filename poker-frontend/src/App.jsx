import React, { useState } from "react";
import "./styles.css";

import Header from "./components/Header";
import Table from "./components/Table";
import Controls from "./components/Controls";

export default function App() {
  // initial seats (6 seats with id + empty player)
  const [seats, setSeats] = useState([
    { id: 1, player: null },
    { id: 2, player: null },
    { id: 3, player: null },
    { id: 4, player: null },
    { id: 5, player: null },
    { id: 6, player: null },
  ]);

  const [pot, setPot] = useState(0);

  // Join seat: click an empty seat to sit down with a starter stack + avatar
  const handleSeatClick = (id) => {
    const name = window.prompt("Enter your name", `Player ${id}`);
    if (!name) return;

    setSeats((prev) =>
      prev.map((seat) =>
        seat.id === id && !seat.player
          ? {
              ...seat,
              player: {
                name,
                chips: 1000,
                avatar: `https://i.pravatar.cc/100?img=${id + 3}`,
              },
            }
          : seat
      )
    );
  };

  // Betting demo: deduct chips (safely) and add to pot
  const handleBet = (id, amount) => {
    if (!amount || amount <= 0) return;

    let actualDeducted = 0;

    setSeats((prev) =>
      prev.map((seat) => {
        if (seat.id !== id || !seat.player) return seat;

        const available = seat.player.chips;
        const deducted = Math.min(available, amount); // can't go below 0
        actualDeducted = deducted;

        return {
          ...seat,
          player: { ...seat.player, chips: available - deducted },
        };
      })
    );

    // add the actual deducted amount to pot
    setPot((prev) => prev + actualDeducted);
  };

  return (
    <div className="page">
      <Header />

      <main role="main" aria-label="Poker Table Arena">
        <Table seats={seats} onSeatClick={handleSeatClick} pot={pot} />
      </main>

      <Controls onBet={handleBet} />
    </div>
  );
}
