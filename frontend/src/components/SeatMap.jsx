function SeatMap({ seats, selectedSeats, onSeatClick, seatsPerRow }) {
  const rows = {};
  seats.forEach((seat) => {
    if (!rows[seat.row]) rows[seat.row] = [];
    rows[seat.row].push(seat);
  });

  return (
    <div className="seats-container">
      {Object.entries(rows).map(([row, rowSeats]) => (
        <div key={row} className="seat-row">
          <span className="row-label">{row}</span>
          {rowSeats.map((seat, idx) => {
            const isSelected = selectedSeats.includes(seat.id);
            let className = "seat";
            if (seat.isBooked) className += " booked";
            else if (isSelected) className += " selected";
            if (seat.type === "premium") className += " premium";

            return (
              <span key={seat.id}>
                {idx === Math.floor(seatsPerRow / 2) && (
                  <span className="seat-gap" />
                )}
                <button
                  className={className}
                  onClick={() => !seat.isBooked && onSeatClick(seat.id)}
                  disabled={seat.isBooked}
                  title={
                    seat.isBooked
                      ? "Already booked"
                      : `${seat.id} - ${seat.type}`
                  }
                >
                  {seat.number}
                </button>
              </span>
            );
          })}
          <span className="row-label">{row}</span>
        </div>
      ))}
    </div>
  );
}

export default SeatMap;
