import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

export default function Navbar() {
  const [query, setQuery] = useState("");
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
        <h1 className="nav-logo">SkyCast</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>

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
