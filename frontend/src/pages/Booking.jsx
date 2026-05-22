import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SeatMap from "../components/SeatMap";

function Booking() {
  const { movieId, showtimeId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [showtime, setShowtime] = useState(null);
  const [seats, setSeats] = useState([]);
  const [seatsPerRow, setSeatsPerRow] = useState(10);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [movieRes, seatsRes] = await Promise.all([
          fetch(`/api/movies/${movieId}`),
          fetch(`/api/bookings/seats/${movieId}/${showtimeId}`),
        ]);

        const movieData = await movieRes.json();
        const seatsData = await seatsRes.json();

        setMovie(movieData);
        setShowtime(movieData.showtimes.find((s) => s.id === showtimeId));
        setSeats(seatsData.seats);
        setSeatsPerRow(seatsData.seatsPerRow);
      } catch {
        setError("Failed to load booking data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [movieId, showtimeId]);

  const handleSeatClick = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          movieId,
          showtimeId,
          seats: selectedSeats,
          customerName,
          email,
          phone,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Booking failed");
      }

      const booking = await res.json();
      navigate(`/confirmation/${booking.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  if (!movie || !showtime) {
    return <div className="error-message">Booking information not found</div>;
  }

  const totalAmount = selectedSeats.length * showtime.price;

  return (
    <div className="booking-page">
      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1>{movie.title}</h1>
      <p className="booking-info">
        {showtime.time} • {showtime.screen} • ${showtime.price.toFixed(2)} per
        ticket
      </p>

      <div className="screen-indicator">
        <div className="screen-curve" />
        <span className="screen-label">Screen</span>
      </div>

      <div className="seat-legend">
        <div className="legend-item">
          <div className="legend-seat available" />
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-seat selected" />
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <div className="legend-seat booked" />
          <span>Booked</span>
        </div>
        <div className="legend-item">
          <div className="legend-seat premium-legend" />
          <span>Premium</span>
        </div>
      </div>

      <SeatMap
        seats={seats}
        selectedSeats={selectedSeats}
        onSeatClick={handleSeatClick}
        seatsPerRow={seatsPerRow}
      />

      {selectedSeats.length > 0 && (
        <form onSubmit={handleSubmit}>
          <div className="booking-summary">
            <h3>Booking Summary</h3>
            <div className="summary-row">
              <span className="label">Seats</span>
              <span>{selectedSeats.sort().join(", ")}</span>
            </div>
            <div className="summary-row">
              <span className="label">Tickets</span>
              <span>{selectedSeats.length}</span>
            </div>
            <div className="summary-row">
              <span className="label">Price per ticket</span>
              <span>${showtime.price.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="amount">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="customer-form">
            <h3>Your Details</h3>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                placeholder="Enter your full name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone (optional)</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button
            type="submit"
            className="btn-primary"
            disabled={submitting || !customerName || !email}
          >
            {submitting ? "Processing..." : `Pay $${totalAmount.toFixed(2)}`}
          </button>
        </form>
      )}
    </div>
  );
}

export default Booking;
