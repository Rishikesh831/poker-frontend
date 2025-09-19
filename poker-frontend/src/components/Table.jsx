// Table.jsx
import Seat from "./Seat";

export default function Table({ seats, onSeatClick, pot }) {
  return (
    <div className="table-area">
      <div className="poker-table">
        
        {/* Pot in the middle */}
        <div className="pot">Pot: {pot}</div>
        
        {/* Seats around table */}
        <div className="seats">
          {seats.map((seat) => (
            <Seat
              key={seat.id}
              seatIndex={seat.id}
              seatData={seat.player}
              onSeatClick={() => onSeatClick(seat.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
