import { useEffect, useState } from "react";

import Header from "./components/Header";
import CitySearch from "./components/CitySearch";
import AQICard from "./components/AQICard";
import Pollutants from "./components/Pollutants";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import Details from "./components/Details";
import SunCycle from "./components/SunCycle";
import AQIChart from "./components/AQIChart";

import { getWeather, getForecast, getAQI } from "./api";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [aqi, setAqi] = useState(null);

  // ⭐ Favorites state
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  // 📍 Load current location weather
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        loadCity(latitude, longitude);
      },
      () => alert("Location permission denied")
    );
  }, []);

  // 🌍 Load weather for a city
  function loadCity(lat, lon) {
    getWeather(lat, lon).then(setWeather);
    getForecast(lat, lon).then(setForecast);
    getAQI(lat, lon).then(setAqi);
  }

  if (!weather || !forecast || !aqi) {
    return <h2 style={{ textAlign: "center" }}>Loading weather data...</h2>;
  }

  return (
    <>
      <Header
        city={weather.name}
        weather={weather}
        favorites={favorites}
        setFavorites={setFavorites}
      />

      <CitySearch onSelectCity={loadCity} />

      <AQICard aqi={aqi.list[0]} />
      <Pollutants data={aqi.list[0].components} />
      <HourlyForecast forecast={forecast} />
      <DailyForecast forecast={forecast} />
      <Details weather={weather} />
      <SunCycle sys={weather.sys} />
      <AQIChart forecast={forecast} aqi={aqi.list[0]} />
    </>
  );
}

export default App;
