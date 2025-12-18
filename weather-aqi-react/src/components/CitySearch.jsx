import { useState } from "react";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

function CitySearch({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  async function handleChange(e) {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    const res = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=5&appid=${API_KEY}`
    );
    const data = await res.json();
    setResults(data);
  }

  return (
    <div className="card">
      <h3>🔍 Search City</h3>

      <input
        value={query}
        onChange={handleChange}
        placeholder="Type city name..."
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "10px",
          border: "none",
          marginBottom: "10px"
        }}
      />

      {results.map((city, i) => (
        <div
          key={i}
          onClick={() => {
            onSelectCity(city.lat, city.lon, city.name);
            setQuery("");
            setResults([]);
          }}
          style={{
            padding: "8px",
            cursor: "pointer",
            borderBottom: "1px solid #ddd"
          }}
        >
          {city.name}, {city.country}
        </div>
      ))}
    </div>
  );
}

export default CitySearch;
