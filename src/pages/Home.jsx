
import { useEffect, useState } from "react";

const cities = [
  { name: "Kathmandu", country: "Nepal", lat: 27.7172, lon: 85.3240 },
  { name: "London", country: "United Kingdom", lat: 51.5072, lon: -0.1276 },
  { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
  { name: "New York", country: "USA", lat: 40.7128, lon: -74.0060 },
  { name: "Paris", country: "France", lat: 48.8566, lon: 2.3522 },
];

function getWeatherDescription(code) {
  if (code === 0) return "Clear Sky";
  if ([1, 2].includes(code)) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Rainy";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snowy";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather conditions";
}

function getWeatherIcon(code, isDay) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌡️";
}

function Home() {
  const [city, setCity] = useState("Kathmandu");

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("weather-unit") || "C";
  });

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  useEffect(() => {
    const selectedCity = cities.find((item) => item.name === city);
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.lat}&longitude=${selectedCity.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve weather information.");
        }

        const data = await response.json();
        setWeather(data.current);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Weather data is currently unavailable. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [city]);

  const temperature = weather
    ? unit === "C"
      ? Math.round(weather.temperature_2m)
      : Math.round((weather.temperature_2m * 9) / 5 + 32)
    : "--";

  const feelsLike = weather
    ? unit === "C"
      ? Math.round(weather.apparent_temperature)
      : Math.round((weather.apparent_temperature * 9) / 5 + 32)
    : "--";

  const selectedCity = cities.find((item) => item.name === city);

  return (
    <div className="dashboard">

      <section className="hero-section">

        <div className="hero-top">
          <div>
            <span className="section-label">WEATHER OVERVIEW</span>
            <h1>Explore the <span>atmosphere.</span></h1>
            <p className="hero-subtitle">
              Real-time weather. Wherever life takes you.
            </p>
          </div>

          <div className="unit-toggle">
            <button
              className={unit === "C" ? "selected" : ""}
              onClick={() => setUnit("C")}
            >
              °C
            </button>

            <button
              className={unit === "F" ? "selected" : ""}
              onClick={() => setUnit("F")}
            >
              °F
            </button>
          </div>
        </div>

        <div className="location-control">
          <div>
            <span className="control-label">YOUR LOCATION</span>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label="Select a city"
            >
              {cities.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}, {item.country}
                </option>
              ))}
            </select>
          </div>

          <span className="location-icon">⌖</span>
        </div>

        {loading && (
          <div className="loading-message">
            <span className="loader"></span>
            Fetching live weather...
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
            <button onClick={() => setCity((current) => current)}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <div className="weather-card">

              <div className="weather-main">
                <div className="weather-location">
                  <span className="live-dot"></span>
                  LIVE CONDITIONS
                </div>

                <h2>{city}</h2>
                <p className="country-name">{selectedCity.country}</p>

                <div className="temperature">
                  {temperature}<span>°{unit}</span>
                </div>

                <p className="weather-description">
                  {getWeatherDescription(weather.weather_code)}
                </p>

                <p className="feels-like">
                  Feels like {feelsLike}°{unit}
                </p>
              </div>

              <div className="weather-visual">
                <div className="weather-orbit"></div>
                <div className="weather-icon">
                  {getWeatherIcon(weather.weather_code, weather.is_day)}
                </div>
                <span>LIVE WEATHER</span>
              </div>

            </div>

            <div className="metrics-grid">

              <div className="metric-card">
                <span className="metric-icon">💧</span>
                <p>Humidity</p>
                <h3>{weather.relative_humidity_2m}%</h3>
                <span>Relative humidity</span>
              </div>

              <div className="metric-card">
                <span className="metric-icon">🌬️</span>
                <p>Wind Speed</p>
                <h3>{weather.wind_speed_10m} <small>km/h</small></h3>
                <span>Current wind speed</span>
              </div>

              <div className="metric-card">
                <span className="metric-icon">🌡️</span>
                <p>Feels Like</p>
                <h3>{feelsLike}°{unit}</h3>
                <span>Apparent temperature</span>
              </div>

              <div className="metric-card">
                <span className="metric-icon">🌧️</span>
                <p>Precipitation</p>
                <h3>{weather.precipitation} <small>mm</small></h3>
                <span>Current precipitation</span>
              </div>

            </div>
          </>
        )}

      </section>

      <footer className="dashboard-footer">
        <span>WEATHERNOW © 2026</span>
        <span>POWERED BY OPEN-METEO</span>
      </footer>

    </div>
  );
}

export default Home;
