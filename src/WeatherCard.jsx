import { motion } from "framer-motion";

const WeatherCard = ({ data }) => {
  const condition = data.weather[0].main.toLowerCase();

  const getAnimationClass = () => {
    if (condition.includes("rain")) return "rain";
    if (condition.includes("cloud")) return "cloud";
    if (condition.includes("clear")) return "sun";
    return "default";
  };

  return (
    <motion.div className="weather-card" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
      <div className={`weather-icon ${getAnimationClass()}`}></div>

      <h2>{data.name}</h2>
      <div className="temp">{Math.round(data.main.temp)}°C</div>
      <p className="desc">{data.weather[0].description}</p>

      <div className="details">
        <span>Humidity: {data.main.humidity}%</span>
        <span>Wind: {data.wind.speed} m/s</span>
      </div>
    </motion.div>
  );
};

export default WeatherCard;