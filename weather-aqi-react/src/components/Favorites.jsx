function Favorites({ favorites, onSelect }) {
  if (favorites.length === 0) return null;

  return (
    <div className="card">
      <h3>⭐ Favorite Cities</h3>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {favorites.map((c, i) => (
          <button
            key={i}
            onClick={() => onSelect(c.lat, c.lon, c.name)}
            style={{
              padding: "8px 14px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              background: "#ffecd2"
            }}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
