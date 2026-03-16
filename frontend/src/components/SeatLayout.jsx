function SeatLayout({ bookedSeats = [], selectedSeat, onSelectSeat }) {
  const seats = Array.from({ length: 40 }, (_, i) => `S${i + 1}`);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 70px)",
        gap: "10px",
        marginTop: "20px",
      }}
    >
      {seats.map((seat) => {
        const isBooked = bookedSeats.includes(seat);
        const isSelected = selectedSeat === seat;

        return (
          <button
            key={seat}
            onClick={() => !isBooked && onSelectSeat(seat)}
            style={{
              padding: "15px",
              border: "none",
              borderRadius: "8px",
              cursor: isBooked ? "not-allowed" : "pointer",
              backgroundColor: isBooked
                ? "#e74c3c"
                : isSelected
                ? "#f39c12"
                : "#2ecc71",
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            {seat}
          </button>
        );
      })}
    </div>
  );
}

export default SeatLayout;