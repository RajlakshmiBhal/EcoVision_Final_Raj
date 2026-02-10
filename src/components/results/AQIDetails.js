import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const COLORS = [
  "#EF5350",
  "#AB47BC",
  "#42A5F5",
  "#26A69A",
  "#FF7043",
  "#8D6E63",
  "#78909C"
];

function AQIDetails({ aqi, pollutants }) {
  if (!aqi || !pollutants) return null;

  // Convert pollutants object → chart data
  const chartData = Object.entries(pollutants).map(
    ([key, value]) => ({
      name: key.toUpperCase(),
      value
    })
  );

  const getAqiText = (aqi) => {
    if (aqi >= 5) return "Very Poor";
    if (aqi >= 4) return "Poor";
    if (aqi >= 3) return "Moderate";
    if (aqi >= 2) return "Fair";
    return "Good";
  };

  return (
    <div className="glass-box p-4 mb-4">
      <h5 className="mb-3">🫁 Air Quality Details</h5>

      <h4 className="fw-bold mb-3">
        AQI Level {aqi} – {getAqiText(aqi)}
      </h4>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {chartData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <p className="small text-muted mt-2">
        Pollutant contribution to air quality (µg/m³)
      </p>
    </div>
  );
}

export default AQIDetails;
