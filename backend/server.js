const express = require("express");
const cors = require("cors");
const path = require("path");
const moviesRouter = require("./routes/movies");
const bookingsRouter = require("./routes/bookings");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/movies", moviesRouter);
app.use("/api/bookings", bookingsRouter);

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

app.listen(PORT, () => {
  console.log(`Magic Movie Ticket server running on http://localhost:${PORT}`);
});
