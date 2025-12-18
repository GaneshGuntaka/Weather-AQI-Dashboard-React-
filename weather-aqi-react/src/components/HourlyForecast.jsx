function HourlyForecast({ forecast }) {
  return (
    <div className="card">
      <h3>Hourly Forecast</h3>

      <div className="forecast-row">
        {forecast.list.slice(0, 6).map((item, index) => {
          const time = new Date(item.dt * 1000).getHours();

          return (
            <div className="forecast-box" key={index}>
              <div>{time}:00</div>
              <div style={{ fontSize: "20px" }}>
                {Math.round(item.main.temp)}°
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HourlyForecast;
