import React from "react";

/**
 * Props:
 * - seat: { id, player: { name, chips, avatar } | null }
 * - onSeatClick: function(id)
 */
export default function Seat({ seat, onSeatClick }) {
  const avatarUrl =
    seat.player?.avatar || `https://i.pravatar.cc/100?img=${seat.id + 3}`;

  return (
    <button
      type="button"
      className={`seat s${seat.id}`}
      aria-label={`Seat ${seat.id}`}
      onClick={() => onSeatClick(seat.id)}
    >
      <img src={avatarUrl} alt={`avatar seat ${seat.id}`} />
      <div className="name">{seat.player ? seat.player.name : `Seat ${seat.id}`}</div>
      <div className="chips">{seat.player ? `💰 ${seat.player.chips}` : "-"}</div>
    </button>
  );
}
