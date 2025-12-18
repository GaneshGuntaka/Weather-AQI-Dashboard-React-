function DailyForecast({ forecast }) {
  const daysMap = {};

  forecast.list.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!daysMap[date]) {
      daysMap[date] = item;
    }
  });

  const days = Object.values(daysMap).slice(0, 7);

  return (
    <div className="card">
      <h3>7-Day Forecast</h3>

      <div className="forecast-row">
        {days.map((day, index) => {
          const d = new Date(day.dt * 1000);
          const name = d.toLocaleDateString("en-US", { weekday: "short" });

          return (
            <div className="forecast-box" key={index}>
              <div>{name}</div>
              <div style={{ fontSize: "20px" }}>
                {Math.round(day.main.temp)}°
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DailyForecast;
