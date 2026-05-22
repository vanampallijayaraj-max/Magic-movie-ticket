# Magic Movie Ticket 🎬

A full-stack movie ticket booking application built with React and Node.js/Express.

## Features

- **Browse Movies** — View a curated catalog of popular movies with posters, ratings, and details
- **Search & Filter** — Search movies by title, genre, or director, and filter by genre
- **Movie Details** — View detailed information including cast, director, description, and available showtimes
- **Interactive Seat Selection** — Visual seat map with premium, standard, and economy sections
- **Booking System** — Complete booking flow with customer details and order confirmation
- **Responsive Design** — Works on desktop, tablet, and mobile devices

## Tech Stack

- **Frontend:** React 18, React Router, Vite
- **Backend:** Node.js, Express
- **Styling:** Custom CSS with modern design (dark theme)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install all dependencies (backend + frontend)
npm run install:all
```

### Development

```bash
# Run both backend and frontend in development mode
npm install
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production

```bash
# Build the frontend
npm run build

# Start the production server
npm start
```

The app will be served at http://localhost:5000

## API Endpoints

| Method | Endpoint                                   | Description            |
| ------ | ------------------------------------------ | ---------------------- |
| GET    | `/api/movies`                              | List all movies        |
| GET    | `/api/movies?search=query&genre=Action`    | Search/filter movies   |
| GET    | `/api/movies/:id`                          | Get movie details      |
| GET    | `/api/bookings/seats/:movieId/:showtimeId` | Get seat availability  |
| POST   | `/api/bookings`                            | Create a booking       |
| GET    | `/api/bookings/:id`                        | Get booking details    |

## Project Structure

```
Magic-movie-ticket/
├── backend/
│   ├── server.js          # Express server entry point
│   ├── data/
│   │   └── movies.js      # Movie data
│   └── routes/
│       ├── movies.js      # Movie API routes
│       └── bookings.js    # Booking API routes
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── components/
│       │   ├── Header.jsx
│       │   ├── MovieCard.jsx
│       │   └── SeatMap.jsx
│       └── pages/
│           ├── Home.jsx
│           ├── MovieDetail.jsx
│           ├── Booking.jsx
│           └── Confirmation.jsx
└── package.json
```
