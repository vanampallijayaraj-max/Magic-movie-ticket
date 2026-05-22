import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <span className="magic">🎬 Magic</span> Tickets
      </Link>
      <form onSubmit={handleSearch} className="header-search">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
    </header>
  );
}

export default Header;
