import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function AQIChart({ forecast, aqi }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!forecast || !aqi || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");

    const labels = forecast.list.slice(0, 6).map(item => {
      const d = new Date(item.dt * 1000);
      return `${d.getHours()}:00`;
    });

    const pm25Values = forecast.list
      .slice(0, 6)
      .map(() => aqi.components.pm2_5);

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "PM2.5 (µg/m³)",
            data: pm25Values,
            borderColor: "#ff7043",
            backgroundColor: "rgba(255,112,67,0.3)",
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

    return () => chart.destroy();
  }, [forecast, aqi]);

  return (
    <div
      style={{
        margin: "20px",
        padding: "16px",
        borderRadius: "12px",
        background: "#f2f2f2",
        height: "300px"
      }}
    >
      <h3>PM2.5 Trend</h3>
      <canvas ref={canvasRef} />
    </div>
  );
}

export default AQIChart;
