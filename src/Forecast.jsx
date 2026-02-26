import { motion } from "framer-motion";

const Forecast = ({ forecast }) => {
  return (
    <div className="forecast-row">
      {forecast.slice(0, 5).map((item, index) => (
        <motion.div
          key={index}
          className="forecast-card"
          whileHover={{ scale: 1.1 }}
        >
          <p>{new Date(item.dt_txt).toLocaleDateString()}</p>
          <h3>{Math.round(item.main.temp)}°C</h3>
        </motion.div>
      ))}
    </div>
  );
};

export default Forecast;