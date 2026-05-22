import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function Confirmation() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await fetch(`/api/bookings/${bookingId}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setBooking(data);
      } catch {
        console.error("Failed to fetch booking");
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  if (!booking) {
    return <div className="error-message">Booking not found</div>;
  }

  return (
    <div className="confirmation-page">
      <div className="confirmation-icon">✓</div>
      <h1>Booking Confirmed!</h1>
      <p className="subtitle">
        Your tickets have been booked successfully. Check your email for
        confirmation.
      </p>

      <div className="ticket-card">
        <div className="ticket-header">
          <h2>{booking.movieTitle}</h2>
          <span className="ticket-id">#{booking.id.slice(0, 8)}</span>
        </div>

        <div className="ticket-details">
          <div className="ticket-detail-item">
            <div className="label">Show Time</div>
            <div className="value">{booking.showtime}</div>
          </div>
          <div className="ticket-detail-item">
            <div className="label">Screen</div>
            <div className="value">{booking.screen}</div>
          </div>
          <div className="ticket-detail-item">
            <div className="label">Seats</div>
            <div className="value">{booking.seats.join(", ")}</div>
          </div>
          <div className="ticket-detail-item">
            <div className="label">Tickets</div>
            <div className="value">{booking.seats.length}</div>
          </div>
          <div className="ticket-detail-item">
            <div className="label">Name</div>
            <div className="value">{booking.customerName}</div>
          </div>
          <div className="ticket-detail-item">
            <div className="label">Email</div>
            <div className="value">{booking.email}</div>
          </div>
        </div>

        <div className="ticket-total">
          <span>Total Paid</span>
          <span className="amount">${booking.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <Link to="/" className="btn-home">
        🎬 Browse More Movies
      </Link>
    </div>
  );
}

export default Confirmation;
