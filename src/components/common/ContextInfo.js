// import React, { useEffect, useState } from "react";

// function ContextInfo() {
//   const [location, setLocation] = useState("Detecting...");
//   const [temperature, setTemperature] = useState("--");
//   const [aqi, setAqi] = useState("--");

//   useEffect(() => {
//     // Mock auto-detection (replace later with real APIs)
//     setTimeout(() => {
//       setLocation("Bhubaneswar, India");
//       setTemperature("32°C");
//       setAqi("Moderate (AQI 85)");
//     }, 1000);
//   }, []);

//   return (
//     <div className="glass-box mb-4 p-4">
//       <h6 className="text-center mb-3">
//         🌍 Environmental Context (Auto-detected)
//       </h6>

//       <div className="row text-center">
//         <div className="col-md-4">
//           <div style={{ fontSize: "1.6rem" }}>📍</div>
//           <strong>Location</strong>
//           <p className="small text-muted">{location}</p>
//         </div>

//         <div className="col-md-4">
//           <div style={{ fontSize: "1.6rem" }}>🌡</div>
//           <strong>Temperature</strong>
//           <p className="small text-muted">{temperature}</p>
//         </div>

//         <div className="col-md-4">
//           <div style={{ fontSize: "1.6rem" }}>☁</div>
//           <strong>Air Quality</strong>
//           <p className="small text-muted">{aqi}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ContextInfo;


import React, { useEffect, useState } from "react";

function ContextInfo({ onContextReady }) {
  const [location, setLocation] = useState("Detecting...");
  const [temperature, setTemperature] = useState("--");
  const [aqi, setAqi] = useState("--");

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation("Location not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          /* 🌡 WEATHER */
          const weatherRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
          );
          const weatherData = await weatherRes.json();

          const tempValue = weatherData.main.temp;

          setLocation(
            `${weatherData.name}, ${weatherData.sys.country}`
          );
          setTemperature(`${tempValue}°C`);

          /* ☁ AQI */
          const aqiRes = await fetch(
            `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
          );
          const aqiData = await aqiRes.json();

          const aqiValue = aqiData.list[0].main.aqi;
          const aqiText = mapAQI(aqiValue);

          setAqi(aqiText);

          /* 🔗 SEND CONTEXT TO HOME */
          if (onContextReady) {
            onContextReady({
              location: `${weatherData.name}, ${weatherData.sys.country}`,
              temperature: tempValue,
              aqi: aqiValue,
              weather: {
                feels_like: weatherData.main.feels_like,
                humidity: weatherData.main.humidity,
                pressure: weatherData.main.pressure,
                condition: weatherData.weather[0].main,
                visibility: weatherData.visibility,
                wind_speed: weatherData.wind.speed
              },
              pollutants: aqiData.list[0].components
            });
          }

        } catch (error) {
          console.error("Error fetching environment data:", error);
          setLocation("Unable to fetch data");
        }
      },
      () => {
        setLocation("Location permission denied");
      }
    );
  }, [API_KEY, onContextReady]);

  return (
    <div className="glass-box mb-4 p-4">
      <h6 className="text-center mb-3">
        🌍 Environmental Context (Real-time)
      </h6>

      <div className="row text-center">
        <div className="col-md-4">
          <div style={{ fontSize: "1.6rem" }}>📍</div>
          <strong>Location</strong>
          <p className="small text-muted">{location}</p>
        </div>

        <div className="col-md-4">
          <div style={{ fontSize: "1.6rem" }}>🌡</div>
          <strong>Temperature</strong>
          <p className="small text-muted">{temperature}</p>
        </div>

        <div className="col-md-4">
          <div style={{ fontSize: "1.6rem" }}>☁</div>
          <strong>Air Quality</strong>
          <p className="small text-muted">{aqi}</p>
        </div>
      </div>
    </div>
  );
}

/* AQI Mapping */
function mapAQI(aqi) {
  switch (aqi) {
    case 1:
      return "Good (AQI 1)";
    case 2:
      return "Fair (AQI 2)";
    case 3:
      return "Moderate (AQI 3)";
    case 4:
      return "Poor (AQI 4)";
    case 5:
      return "Very Poor (AQI 5)";
    default:
      return "Unknown AQI";
  }
}

export default ContextInfo;
