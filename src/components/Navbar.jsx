import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";
import { useCity } from "../context/CityContext";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const { city } = useCity();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim === "") return;

    navigate(`/search/${query}`);
    setQuery("");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">Weatherly</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to={`/forecast/${encodeURIComponent(city)}`}>Forecast</Link>

          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">🔍</button>
          </form>
        </div>
      </div>
    </nav>
  );
}
