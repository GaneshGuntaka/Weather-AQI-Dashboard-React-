function SunCycle({ sys }) {
  const sunriseTime = sys.sunrise * 1000;
  const sunsetTime = sys.sunset * 1000;
  const now = Date.now();

  const sunrise = new Date(sunriseTime);
  const sunset = new Date(sunsetTime);

  let progress = 0;
  if (now > sunriseTime && now < sunsetTime) {
    progress = ((now - sunriseTime) / (sunsetTime - sunriseTime)) * 100;
  } else if (now >= sunsetTime) {
    progress = 100;
  }

  return (
    <div className="card">
      <h3>Sun Cycle</h3>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontWeight: "600",
          marginBottom: "8px"
        }}
      >
        <div>🌅 {sunrise.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
        <div>🌇 {sunset.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
      </div>

      <div className="sun-bar">
        <div
          className="sun-progress"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default SunCycle;
