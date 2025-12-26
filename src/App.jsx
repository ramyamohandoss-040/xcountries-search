import { useEffect, useState, useMemo } from "react";
import "./App.css";

const API_URL =
  "https://xcountries-backend.labs.crio.do/all";

function App() {
  const [countries, setCountries] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setCountries(data || []);
      } catch (err) {
        console.error("Error fetching countries:", err);
      }
    }
    fetchCountries();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === "") return countries;
    return countries.filter((c) =>
      String(c.name || "").toLowerCase().includes(q)
    );
  }, [query, countries]);

  return (
    <div className="page">
      <h1>Countries Search</h1>

      <input
        type="text"
        className="searchInput"
        placeholder="Search countries..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search countries"
      />

      <div className="countriesContainer">
        {filtered.map((country, idx) => (
          <div className="countryCard" key={`${country.name}-${idx}`}>
            <img
              src={country.flag || "https://via.placeholder.com/100x60?text=No+Flag"}
              alt={`${country.name || "Unknown"} flag`}
              className="flag"
            />
            <p className="name">{country.name || "Unknown"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;