// Seat.jsx
export default function Seat({ seatIndex, seatData, onSeatClick }) {
  return (
    <button className={`seat s${seatIndex}`} onClick={onSeatClick}>
      {seatData ? (
        <>
          <img
            src={seatData.avatar}
            alt={seatData.name}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              marginBottom: "6px",
            }}
          />
          <div className="name">{seatData.name}</div>
          <div className="chips">{seatData.chips} chips</div>
        </>
      ) : (
        <span>+ Join</span>
      )}
    </button>
  );
}
