function Pollutants({ data }) {
  return (
    <div className="card">
      <h3>Air Pollutants (µg/m³)</h3>

      <div className="pollutant-grid">
        <div className="pollutant-item">
          PM2.5<br /><b>{data.pm2_5}</b>
        </div>

        <div className="pollutant-item">
          PM10<br /><b>{data.pm10}</b>
        </div>

        <div className="pollutant-item">
          NO₂<br /><b>{data.no2}</b>
        </div>

        <div className="pollutant-item">
          O₃<br /><b>{data.o3}</b>
        </div>
      </div>
    </div>
  );
}

export default Pollutants;
