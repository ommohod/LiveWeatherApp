import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AllStyles = () => (
  <style>{`
    :root {
      --light-bg-overlay: rgba(255, 255, 255, 0.1);
      --light-card-bg: rgba(255, 255, 255, 0.25);
      --light-text: #2c3e50;
      --light-accent: #3498db;
      --backdrop-filter: blur(10px);
    }
    html, body, #root { height: 100%; margin: 0; padding: 0; font-family: 'Poppins', sans-serif; }
    .weather-container { width: 100%; min-height: 100vh; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; box-sizing: border-box; transition: background 1s ease-in-out; }
    .weather-container::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-color: var(--light-bg-overlay); backdrop-filter: var(--backdrop-filter); z-index: 0; }
    .content { position: relative; z-index: 4; max-width: 550px; width: 100%; color: var(--light-text); text-align: center; padding: 0 1rem; }
    .content h2 { font-size: 2.8rem; font-weight: 300; margin-bottom: 2rem; }
    .input-section { display: flex; gap: 1rem; margin-bottom: 2rem; justify-content: center; }
    .input-section input { flex-grow: 1; padding: 0.9rem 1.5rem; border-radius: 50px; background-color: var(--light-card-bg); color: inherit; font-size: 1rem; outline: none; border: 1px solid transparent; max-width: 400px; }
    .input-section button { padding: 0.9rem 1.5rem; border: none; background-color: var(--light-accent); color: #fff; border-radius: 50px; cursor: pointer; font-weight: 500; }
    .weather-display { background-color: var(--light-card-bg); padding: 1.5rem 2rem; border-radius: 20px; text-align: left; border: 1px solid rgba(255, 255, 255, 0.1); }
    .weather-header { display: flex; align-items: center; justify-content: space-between; padding-bottom: 1rem; margin-bottom: 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.15); }
    .weather-header h3 { font-size: 1.8rem; margin: 0; }
    .weather-header img { width: 50px; height: 50px; }
    .weather-details p { font-size: 1.1rem; margin: 0.5rem 0; }
    .error-message { color: #c0392b; background: rgba(192, 57, 43, 0.2); padding: 1rem; border-radius: 15px; }
    .rain-container, .clouds-container, .sun-container { position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; pointer-events: none; z-index: 1; }
    .drop { position: absolute; bottom: 100%; width: 1px; background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.25)); animation: fall 1s linear infinite; }
    @keyframes fall { to { transform: translateY(105vh); } }
    .cloud { position: absolute; background: rgba(255, 255, 255, 0.1); border-radius: 50%; animation: drift linear infinite; }
    @keyframes drift { from { transform: translateX(-300px); } to { transform: translateX(100vw); } }
    .sun { position: absolute; top: 10%; right: 10%; width: 100px; height: 100px; background: #FFD700; border-radius: 50%; box-shadow: 0 0 40px #FFD700; animation: pulse 4s infinite ease-in-out; }
    @keyframes pulse { 50% { transform: scale(1.1); } }
    .weather-container.clear, .weather-container.default { background: linear-gradient(135deg, #74ebd5, #acb6e5); }
    .weather-container.clouds { background: linear-gradient(135deg, #bdc3c7, #2c3e50); }
    .weather-container.rain { background: linear-gradient(135deg, #606c88, #3f4c6b); }
    .emergency-btn { position: fixed; right: 20px; bottom: 20px; padding: 15px 25px; background-color: #e74c3c; color: white; border: none; border-radius: 50px; font-weight: bold; cursor: pointer; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
  `}</style>
);

const Rain = () => <div className="rain-container">{[...Array(100)].map((_, i) => <div key={i} className="drop" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }} />)}</div>;
const AnimatedClouds = () => <div className="clouds-container"><div className="cloud" style={{ width: '250px', height: '80px', top: '15%', animationDuration: '75s' }} /></div>;
const Sun = () => <div className="sun-container"><div className="sun" /></div>;

<<<<<<< HEAD
// ✅ Use env variable
const API_KEY = process.env.REACT_APP_WEATHERBIT_KEY;
=======
const API_KEY = '5c96da64a6e14d1ab7070bfd2cd11b50';
>>>>>>> 28a8418a308c6dd9d1b049f6264378b8d441034d
const API_URL = 'https://api.weatherbit.io/v2.0/current';

const getWeatherType = (code) => {
  if (code >= 200 && code < 300) return 'thunderstorm';
  if (code >= 300 && code < 600) return 'rain';
  if (code >= 600 && code < 700) return 'snow';
  if (code === 800) return 'clear';
  if (code > 800) return 'clouds';
  return 'default';
};

const Weather = () => {
  const [location, setLocation] = useState(null);
  const [city, setCity] = useState(null);
  const [inputCity, setInputCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("Requesting location access...");
  const navigate = useNavigate();
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => setLocation({ lat: position.coords.latitude, lon: position.coords.longitude }),
      () => { setError("Location access denied. Showing default city."); setCity('Delhi'); }
    );
  }, []);

  useEffect(() => {
    if (!API_KEY) {
      setError("Missing Weatherbit API key. Set REACT_APP_WEATHERBIT_KEY.");
      return;
    }
    if (!location && !city) return;

    const controller = new AbortController();
    const fetchWeatherData = async () => {
      setLoading(true);
      setError(null);
      const url = location
        ? `${API_URL}?lat=${location.lat}&lon=${location.lon}&key=${API_KEY}`
        : `${API_URL}?city=${city}&key=${API_KEY}`;
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Could not fetch weather data. Check API key or city name.');
        const data = await response.json();
        const currentData = data.data && data.data[0];
        if (currentData) {
          setWeatherData(currentData);
          setInputCity(currentData.city_name);
        } else {
          throw new Error('No weather data found for this location.');
        }
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWeatherData();
    return () => controller.abort();
  }, [location, city]);

  useEffect(() => {
    if (weatherData) {
      if (initialLoad) {
        setInitialLoad(false);
        return;
      }
      const weatherType = getWeatherType(weatherData.weather.code);
      const message = `Weather in ${weatherData.city_name}: ${weatherData.weather.description}`;
      switch (weatherType) {
        case 'rain':
        case 'thunderstorm':
          toast.warn(message, { theme: "colored" });
          break;
        case 'snow':
          toast.info(message, { theme: "colored" });
          break;
        case 'clear':
          toast.success(message, { theme: "colored" });
          break;
        case 'clouds':
          toast.info(message, { theme: "colored" });
          break;
        default:
          toast(message);
          break;
      }
    }
  }, [weatherData]);

  const handleSearch = () => {
    if (inputCity.trim()) {
      setLocation(null);
      setCity(inputCity.trim());
    }
  };
  const handleKeyPress = (e) => e.key === 'Enter' && handleSearch();
  const handleEmergencyClick = () => navigate('/nearby');

  const weatherType = weatherData ? getWeatherType(weatherData.weather.code) : 'default';

  return (
    <>
      <AllStyles />
      <ToastContainer position="top-right" autoClose={5000} />
      <div className={`weather-container ${weatherType}`}>
        {weatherType === 'clear' && <Sun />}
        {['rain', 'clouds', 'thunderstorm', 'snow'].includes(weatherType) && <AnimatedClouds />}
        {weatherType === 'rain' && <Rain />}

        <div className="content">
          <h2>Weather Dashboard</h2>
          <div className="input-section">
            <input
              type="text"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city..."
            />
            <button onClick={handleSearch} disabled={loading}>{loading ? 'Loading...' : 'Search'}</button>
          </div>
          {error && <p className="error-message">{error}</p>}
          {!loading && !error && weatherData && (
            <div className="weather-display">
              <div className="weather-header">
                <h3>{weatherData.city_name}, {weatherData.country_code}</h3>
                <img src={`https://www.weatherbit.io/static/img/icons/${weatherData.weather.icon}.png`} alt={weatherData.weather.description} />
              </div>
              <div className="weather-details">
                <p><strong>Temperature:</strong> {weatherData.temp}°C</p>
                <p><strong>Weather:</strong> {weatherData.weather.description}</p>
                <p><strong>Humidity:</strong> {weatherData.rh}%</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <button className="emergency-btn" onClick={handleEmergencyClick}>EMERGENCY</button>
    </>
  );
};

export default Weather;
