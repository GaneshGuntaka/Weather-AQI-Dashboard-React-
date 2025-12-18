function Header({ city, weather, favorites, setFavorites }) {
  function saveCity() {
    if (!weather) return;

    const newCity = {
      name: weather.name,
      lat: weather.coord.lat,
      lon: weather.coord.lon
    };

    // prevent duplicates
    const exists = favorites.some(c => c.name === newCity.name);
    if (exists) return;

    const updated = [...favorites, newCity];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <header>
      <h2>{city}</h2>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={saveCity}
          style={{
            padding: "6px 14px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          ⭐ Save City
        </button>

        <button
          onClick={() => document.body.classList.toggle("dark")}
          style={{
            padding: "6px 14px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          🌙 / ☀️
        </button>
      </div>
    </header>
  );
}

export default Header;
