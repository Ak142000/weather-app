import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./App.css";

// weather icons
import clear from "./assets/clear.png";
import cloud from "./assets/cloud.png";
import drizzle from "./assets/dizzling.png";
import rain from "./assets/rain.png";
import snow from "./assets/snows.png";
import humidityIcon from "./assets/humidity.png";
import windIcon from "./assets/wind.png";

const WeatherDetails = ({ icon, temp, city, country, lat, lng, humidity, wind }) => {
  return (
    <motion.div
      className="weather-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="image">
        <motion.img
          src={icon}
          alt="weather-icon"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <div className="temp">{temp}°C</div>
      <div className="city">
        {city}, <span className="country">{country}</span>
      </div>

      <div className="cord">
        <div>
          <span className="label">Latitude:</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="label">Longitude:</span>
          <span>{lng}</span>
        </div>
      </div>

      <div className="data-container">
        <div className="data">
          <img src={humidityIcon} alt="humidity-icon" />
          <span>Humidity</span>
          <span>{humidity}%</span>
        </div>
        <div className="data">
          <img src={windIcon} alt="wind-icon" />
          <span>Wind</span>
          <span>{wind} km/h</span>
        </div>
      </div>
    </motion.div>
  );
};

function App() {
  const Api_Key = "53a5d10d2e46fbef20d39418f94b1af4";

  const [text, setText] = useState("");
  const [icon, setIcon] = useState(clear);
  const [temp, setTemp] = useState(25);
  const [city, setCity] = useState("Chennai");
  const [country, setCountry] = useState("IN");
  const [lat, setLat] = useState(0);
  const [lng, setLng] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [weatherType, setWeatherType] = useState("Clear");

  const fetchWeather = async (place) => {
    if (!place) return;
    setLoading(true);

    let Url = `https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=${Api_Key}&units=metric`;

    try {
      let response = await fetch(Url);
      let data = await response.json();

      if (data.cod === "404") {
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      setCity(data.name);
      setCountry(data.sys.country);
      setTemp(Math.round(data.main.temp));
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setLat(data.coord.lat);
      setLng(data.coord.lon);

      const weather = data.weather[0].main;
      setWeatherType(weather);

      if (weather === "Clear") setIcon(clear);
      else if (weather === "Clouds") setIcon(cloud);
      else if (weather === "Drizzle") setIcon(drizzle);
      else if (weather === "Rain") setIcon(rain);
      else if (weather === "Snow") setIcon(snow);
      else setIcon(clear);

      setCityNotFound(false);
    } catch (error) {
      console.log("Error fetching weather data:", error.message);
      setCityNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  // ✅ load Chennai weather by default
  useEffect(() => {
    fetchWeather("Chennai");
  }, []);

  const handleCity = (e) => setText(e.target.value);

  const searchKey = (e) => {
    if (e.key === "Enter") {
      fetchWeather(text);
    }
  };

  return (
    <div className={`container ${weatherType.toLowerCase()}`}>
      {/* Weather Effects */}
       <div className={`container ${weatherType.toLowerCase()}`}>
  {/* Clouds in background */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>
      {weatherType === "Rain" && <div className="rain"></div>}
      {weatherType === "Snow" && <div className="snow"></div>}
      {weatherType === "Clouds" && <div className="clouds"></div>}
      {weatherType === "Drizzle" && <div className="drizzle"></div>}
      {weatherType === "Clear" && <div className="sun"></div>}

      {/* Search */}
      <motion.div
        className="input-container"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <input
          type="text"
          placeholder="Search city..."
          onChange={handleCity}
          value={text}
          onKeyDown={searchKey}
        />
        <button className="search-btn" onClick={() => fetchWeather(text)}>
          🔍
        </button>
      </motion.div>

      {loading && <p className="msg">Loading...</p>}
      {cityNotFound && <p className="msg">City not found 😞</p>}

      {!loading && !cityNotFound && (
        <WeatherDetails
          icon={icon}
          temp={temp}
          city={city}
          country={country}
          lat={lat}
          lng={lng}
          humidity={humidity}
          wind={wind}
        />
      )}

      <motion.p
        className="copyright"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Designed by <span>Ajith Kumar</span>
      </motion.p>
    </div>
    </div>
);

}

export default App;




