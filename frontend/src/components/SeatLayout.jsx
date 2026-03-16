function SeatLayout({
  bookedSeats = [],
  seatStatuses = [],
  selectedSeat,
  onSelectSeat,
  title = "Select Seat",
  allowCurrentSeat = null,
  totalSeats = 40,
}) {
  const seats = Array.from({ length: totalSeats }, (_, i) => `S${i + 1}`);

  const getSeatStatus = (seat) => {
    const found = seatStatuses.find((item) => item.seatNumber === seat);
    return found ? found.status : null;
  };

  const isSeatBlocked = (seat) => {
    if (allowCurrentSeat && seat === allowCurrentSeat) return false;

    if (seatStatuses.length > 0) {
      return seatStatuses.some((item) => item.seatNumber === seat);
    }

    return bookedSeats.includes(seat);
  };

  const getSeatColor = (seat) => {
    const status = getSeatStatus(seat);
    const isSelected = selectedSeat === seat;

    if (isSelected) return "#f59e0b";
    if (status === "BOOKED") return "#ef4444";
    if (status === "RESERVED") return "#fdba74";
    if (bookedSeats.includes(seat) && seatStatuses.length === 0) return "#ef4444";
    return "#22c55e";
  };

  return (
    <div className="seat-layout-wrap">
      <div className="seat-layout-header">
        <h3 style={{ margin: 0 }}>{title}</h3>
        {selectedSeat && (
          <span className="badge badge-active">Selected: {selectedSeat}</span>
        )}
      </div>

      <div className="seat-legend">
        <div className="seat-legend-item">
          <span className="seat-box" style={{ background: "#22c55e" }}></span>
          Available
        </div>
        <div className="seat-legend-item">
          <span className="seat-box" style={{ background: "#ef4444" }}></span>
          Booked
        </div>
        <div className="seat-legend-item">
          <span className="seat-box" style={{ background: "#fdba74" }}></span>
          Reserved
        </div>
        <div className="seat-legend-item">
          <span className="seat-box" style={{ background: "#f59e0b" }}></span>
          Selected
        </div>
      </div>

      <div className="bus-screen">FRONT OF BUS</div>

      <div className="seat-grid">
        {seats.map((seat, index) => {
          const blocked = isSeatBlocked(seat);
          const showGapAfterSecondColumn = index % 4 === 1;

          return (
            <div key={seat} className={showGapAfterSecondColumn ? "seat-gap" : ""}>
              <button
                className="seat-btn"
                onClick={() => !blocked && onSelectSeat(seat)}
                disabled={blocked}
                style={{ backgroundColor: getSeatColor(seat) }}
              >
                {seat}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SeatLayout;