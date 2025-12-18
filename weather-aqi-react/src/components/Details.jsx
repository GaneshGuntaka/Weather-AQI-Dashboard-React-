function Details({ weather }) {
  // Weather condition
  const condition = weather.weather[0].main;

  // Icon mapping
  const iconMap = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Haze: "🌫️",
    Fog: "🌫️"
  };

  return (
    <div className="card">
      <h3>Weather Details</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "14px",
          marginTop: "10px"
        }}
      >
        <div className="forecast-box">
          💧 Humidity
          <div>{weather.main.humidity}%</div>
        </div>

        <div className="forecast-box">
          🌬️ Wind
          <div>{Math.round(weather.wind.speed * 3.6)} km/h</div>
        </div>

        <div className="forecast-box">
          📈 Pressure
          <div>{weather.main.pressure} hPa</div>
        </div>

        <div className="forecast-box">
          👁️ Visibility
          <div>{weather.visibility / 1000} km</div>
        </div>

        <div className="forecast-box">
          🌡️ Feels Like
          <div>{Math.round(weather.main.feels_like)}°</div>
        </div>

        <div className="forecast-box">
          {iconMap[condition] || "🌈"} Condition
          <div>{condition}</div>
        </div>
      </div>
    </div>
  );
}

export default Details;
