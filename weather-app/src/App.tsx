import React, { useEffect, useState } from 'react';
import type { WeatherData } from './types';

const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;

function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeather(latitude, longitude);
      },
      (err) => {
        let message = 'Unable to get your location. ';
        switch (err.code) {
          case err.PERMISSION_DENIED:
            message += 'Please enable location access in your browser settings.';
            break;
          case err.POSITION_UNAVAILABLE:
            message += 'Location information is unavailable.';
            break;
          case err.TIMEOUT:
            message += 'Request timeout. Please try again.';
            break;
          default:
            message += 'An unknown error occurred.';
        }
        setError(message);
        setLoading(false);
      }
    );
  }, []);

  async function fetchWeather(latitude: number, longitude: number) {
    if (!API_KEY) {
      setError('Please set your OpenWeatherMap API key in the .env file (VITE_OPENWEATHER_API_KEY).');
      setLoading(false);
      return;
    }

    const url = `${API_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Weather API error: ${res.status}`);
      }
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(`Failed to fetch weather data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="container">
        <h1>Weather by Location</h1>
        <div className="loading"><p>Getting your location...</p></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h1>Weather by Location</h1>
        <div className="error"><p>{error}</p></div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="container">
      <h1>Weather by Location</h1>
      <div className="weather-info">
        <div className="location">
          <h2>{data.name}, {data.sys.country}</h2>
          <p>{data.coord.lat.toFixed(2)}°, {data.coord.lon.toFixed(2)}°</p>
        </div>
        <div className="weather-main">
          <div className="temperature">
            <span className="temp-value">{Math.round(data.main.temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
          <div className="condition">
            <p>{data.weather[0].main}</p>
            <p id="feelsLike">Feels like {Math.round(data.main.feels_like)}°C</p>
          </div>
        </div>
        <div className="weather-details">
          <div className="detail">
            <span className="label">Humidity</span>
            <span className="value">{data.main.humidity}%</span>
          </div>
          <div className="detail">
            <span className="label">Wind Speed</span>
            <span className="value">{data.wind.speed.toFixed(1)} m/s</span>
          </div>
          <div className="detail">
            <span className="label">Pressure</span>
            <span className="value">{data.main.pressure} hPa</span>
          </div>
          <div className="detail">
            <span className="label">Visibility</span>
            <span className="value">{(data.visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>
      </div>
      <div className="instructions">
        <p>This app uses your browser's geolocation feature to determine your location and fetch current weather data.</p>
      </div>
    </div>
  );
}

export default App;
