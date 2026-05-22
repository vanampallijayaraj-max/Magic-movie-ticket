const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const movies = require("../data/movies");

const bookings = [];
const bookedSeats = {};

function getBookedSeats(movieId, showtimeId) {
  const key = `${movieId}-${showtimeId}`;
  if (!bookedSeats[key]) {
    bookedSeats[key] = new Set();
  }
  return bookedSeats[key];
}

router.get("/seats/:movieId/:showtimeId", (req, res) => {
  const { movieId, showtimeId } = req.params;
  const booked = getBookedSeats(movieId, showtimeId);

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const seatsPerRow = 10;
  const seats = [];

  for (const row of rows) {
    for (let num = 1; num <= seatsPerRow; num++) {
      const seatId = `${row}${num}`;
      const type =
        row <= "B" ? "premium" : row <= "E" ? "standard" : "economy";
      seats.push({
        id: seatId,
        row,
        number: num,
        type,
        isBooked: booked.has(seatId),
      });
    }
  }

  res.json({ seats, totalRows: rows.length, seatsPerRow });
});

router.post("/", (req, res) => {
  const { movieId, showtimeId, seats: selectedSeats, customerName, email, phone } = req.body;

  if (!movieId || !showtimeId || !selectedSeats || !selectedSeats.length) {
    return res.status(400).json({ error: "Missing required booking details" });
  }

  if (!customerName || !email) {
    return res.status(400).json({ error: "Customer name and email are required" });
  }

  const movie = movies.find((m) => m.id === parseInt(movieId));
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  const showtime = movie.showtimes.find((s) => s.id === showtimeId);
  if (!showtime) {
    return res.status(404).json({ error: "Showtime not found" });
  }

  const booked = getBookedSeats(movieId, showtimeId);
  const alreadyBooked = selectedSeats.filter((s) => booked.has(s));
  if (alreadyBooked.length > 0) {
    return res
      .status(409)
      .json({ error: "Some seats are already booked", seats: alreadyBooked });
  }

  selectedSeats.forEach((s) => booked.add(s));

  const booking = {
    id: uuidv4(),
    movieId: movie.id,
    movieTitle: movie.title,
    showtime: showtime.time,
    screen: showtime.screen,
    seats: selectedSeats,
    customerName,
    email,
    phone: phone || "",
    totalAmount: selectedSeats.length * showtime.price,
    pricePerTicket: showtime.price,
    bookedAt: new Date().toISOString(),
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

router.get("/:id", (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ error: "Booking not found" });
  }
  res.json(booking);
});

module.exports = router;
