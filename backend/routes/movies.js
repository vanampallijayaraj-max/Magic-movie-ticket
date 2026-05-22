const express = require("express");
const router = express.Router();
const movies = require("../data/movies");

router.get("/", (req, res) => {
  const { genre, search } = req.query;
  let filtered = [...movies];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q)
    );
  }

  if (genre) {
    filtered = filtered.filter((m) =>
      m.genre.toLowerCase().includes(genre.toLowerCase())
    );
  }

  const summaries = filtered.map(({ id, title, genre, duration, rating, language, poster }) => ({
    id,
    title,
    genre,
    duration,
    rating,
    language,
    poster,
  }));

  res.json(summaries);
});

router.get("/:id", (req, res) => {
  const movie = movies.find((m) => m.id === parseInt(req.params.id));
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }
  res.json(movie);
});

module.exports = router;
