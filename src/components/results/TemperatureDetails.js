import React from "react";

function TemperatureDetails({ temperature, weather }) {
  if (temperature === undefined) return null;

  const getTempStatus = (temp) => {
    if (temp >= 35) return { text: "High Heat Stress", color: "text-danger" };
    if (temp >= 30) return { text: "Moderate Heat", color: "text-warning" };
    return { text: "Comfortable", color: "text-success" };
  };

  const status = getTempStatus(temperature);

  return (
    <div className="glass-box p-4 mb-4">
      <h5 className="mb-3">🌡 Temperature Details</h5>

      <h2 className={`fw-bold ${status.color}`}>
        {temperature}°C
      </h2>
      <p className="mb-2">{status.text}</p>

      {weather && (
        <div className="mt-3 small text-muted">
          <p>Feels Like: {weather.feels_like}°C</p>
          <p>Humidity: {weather.humidity}%</p>
          <p>Pressure: {weather.pressure} hPa</p>
          <p>Wind Speed: {weather.wind_speed} m/s</p>
          <p>Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
}

export default TemperatureDetails;
