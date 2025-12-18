function AQICard({ aqi }) {
  const labels = ["Good", "Fair", "Moderate", "Poor", "Very Poor"];
  const colors = ["#4caf50", "#8bc34a", "#ffb300", "#ff7043", "#9c27b0"];

  const level = aqi.main.aqi - 1;

  return (
    <div className="card" style={{ textAlign: "center" }}>
      <h3>Air Quality Index</h3>

      <div
        className="aqi-value"
        style={{ color: colors[level] }}
      >
        {aqi.main.aqi}
      </div>

      <p style={{ fontWeight: "600", color: colors[level] }}>
        {labels[level]}
      </p>

      <p style={{ fontSize: "14px", color: "#666" }}>
        {
          [
            "Air is clean and healthy 🌿",
            "Acceptable air quality 🙂",
            "Sensitive people be cautious 😷",
            "Avoid outdoor activity ⚠️",
            "Stay indoors 🚫"
          ][level]
        }
      </p>
    </div>
  );
}

export default AQICard;
