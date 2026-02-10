// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Navbar from "../components/layout/Navbar";

// function Results() {
//   const navigate = useNavigate();
//   const { state } = useLocation();

//   if (!state) {
//     return (
//       <>
//         <Navbar />
//         <div className="container text-center mt-5">
//           <div className="glass-box p-5">
//             <h4>No analysis data found</h4>
//             <button className="eco-btn mt-3" onClick={() => navigate("/")}>
//               Back to Home
//             </button>
//           </div>
//         </div>
//       </>
//     );
//   }

//   const leaf_health =
//     state.leaf_health || state.leaf_analysis?.label || "Unknown";

//   const leaf_confidence =
//     state.leaf_confidence || state.leaf_analysis?.confidence || 0;

//   const soil = state.soil_analysis;
//   const water = state.water_analysis;

//   return (
//     <>
//       <Navbar />

//       <div className="hero">
//         <h1>Environmental Intelligence</h1>
//         <p>Insights derived from natural indicators</p>
//       </div>

//       <div className="container mb-5">

//         {/* LEAF */}
//         <div className="glass-box p-4 mb-4">
//           <h5>🧠 Leaf Health</h5>
//           <span className="badge bg-success">{leaf_health}</span>

//           <div className="progress mt-2">
//             <div
//               className="progress-bar bg-success"
//               style={{ width: `${leaf_confidence * 100}%` }}
//             >
//               {(leaf_confidence * 100).toFixed(1)}%
//             </div>
//           </div>
//         </div>

//         {/* SOIL */}
//         {soil && (
//           <div className="glass-box p-4 mb-4">
//             <h5>🌱 Soil Condition</h5>
//             <p><strong>Condition:</strong> {soil.soil_condition}</p>
//             <p><strong>Moisture:</strong> {soil.moisture_level}</p>
//             <p><strong>Risk:</strong> {soil.risk}</p>

//             <div className="progress">
//               <div
//                 className="progress-bar bg-info"
//                 style={{ width: `${soil.confidence * 100}%` }}
//               >
//                 {(soil.confidence * 100).toFixed(1)}%
//               </div>
//             </div>
//           </div>
//         )}

//         {/* WATER */}
//         {water && (
//           <div className="glass-box p-4 mb-4">
//             <h5>💧 Water Quality</h5>
//             <p><strong>Quality:</strong> {water.water_quality}</p>
//             <p><strong>Risk:</strong> {water.pollution_risk}</p>
//           </div>
//         )}

//         <div className="text-center">
//           <button className="eco-btn" onClick={() => navigate("/")}>
//             Back to Inputs
//           </button>
//         </div>

//       </div>
//     </>
//   );
// }

// export default Results;



// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Navbar from "../components/layout/Navbar";

// function Results() {
//   const navigate = useNavigate();
//   const { state } = useLocation();

//   if (!state) {
//     return (
//       <>
//         <Navbar />
//         <div className="container text-center mt-5">
//           <div className="glass-box p-5">
//             <h4>No analysis data found</h4>
//             <button className="eco-btn mt-3" onClick={() => navigate("/")}>
//               Back to Home
//             </button>
//           </div>
//         </div>
//       </>
//     );
//   }

//   const {
//     climate_status,
//     leaf_health,
//     leaf_confidence,
//     soil_analysis,
//     water_analysis
//   } = state;

//   return (
//     <>
//       <Navbar />

//       {/* ================= TOP SECTION ================= */}
//       <div className="container mt-4 mb-4">
//         <div
//           className="glass-box p-4 text-center"
//           style={{
//             background: "linear-gradient(135deg, #FFE8CC, #FFF3E0)"
//           }}
//         >
//           <h6 className="text-muted mb-1">
//             Overall Environmental Condition
//           </h6>
//           <h2 className="fw-bold text-warning">
//             {climate_status || "Environmental Risk Detected"}
//           </h2>
//         </div>
//       </div>

//       {/* ================= NATURE AS SENSOR CARDS ================= */}
//       <div className="container mb-5">
//         <div className="row">

//           {/* 🌿 LEAF CARD */}
//           <div className="col-md-4 mb-4">
//             <div className="glass-box p-4 h-100">
//               <h5>🍃 Leaf Intelligence</h5>

//               <span
//                 className={`badge ${
//                   leaf_health === "Healthy"
//                     ? "bg-success"
//                     : "bg-danger"
//                 }`}
//               >
//                 {leaf_health}
//               </span>

//               <p className="mt-3 mb-1 small">Confidence</p>
//               <div className="progress">
//                 <div
//                   className={`progress-bar ${
//                     leaf_health === "Healthy"
//                       ? "bg-success"
//                       : "bg-warning"
//                   }`}
//                   style={{ width: `${leaf_confidence * 100}%` }}
//                 >
//                   {(leaf_confidence * 100).toFixed(1)}%
//                 </div>
//               </div>

//               <p className="small text-muted mt-2">
//                 AI-based leaf stress detection
//               </p>
//             </div>
//           </div>

//           {/* 🌱 SOIL CARD */}
//           <div className="col-md-4 mb-4">
//             <div className="glass-box p-4 h-100">
//               <h5>🌱 Soil Intelligence</h5>

//               {soil_analysis ? (
//                 <>
//                   <p className="mb-1">
//                     <strong>Condition:</strong> {soil_analysis.soil_condition}
//                   </p>
//                   <p className="mb-1">
//                     <strong>Moisture:</strong> {soil_analysis.moisture_level}
//                   </p>
//                   <p className="mb-1">
//                     <strong>Risk:</strong> {soil_analysis.risk}
//                   </p>
//                   <p className="small text-muted">
//                     Confidence: {(soil_analysis.confidence * 100).toFixed(1)}%
//                   </p>
//                 </>
//               ) : (
//                 <p className="text-muted small">
//                   No soil data provided
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* 💧 WATER CARD */}
//           <div className="col-md-4 mb-4">
//             <div className="glass-box p-4 h-100">
//               <h5>💧 Water Intelligence</h5>

//               {water_analysis ? (
//                 <>
//                   <p className="mb-1">
//                     <strong>Quality:</strong>{" "}
//                     {water_analysis.water_quality}
//                   </p>
//                   <p className="mb-1">
//                     <strong>Pollution Risk:</strong>{" "}
//                     {water_analysis.pollution_risk}
//                   </p>
//                   <p className="small text-muted">
//                     Visual turbidity & brightness analysis
//                   </p>
//                 </>
//               ) : (
//                 <p className="text-muted small">
//                   No water data provided
//                 </p>
//               )}
//             </div>
//           </div>

//         </div>

//         {/* BACK BUTTON */}
//         <div className="text-center mt-3">
//           <button className="eco-btn" onClick={() => navigate("/")}>
//             Back to Inputs
//           </button>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Results;



import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import TemperatureDetails from "../components/results/TemperatureDetails";
import AQIDetails from "../components/results/AQIDetails";

function Results() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Safety check
  if (!state) {
    return (
      <>
        <Navbar />
        <div className="container text-center mt-5">
          <div className="glass-box p-5">
            <h4>No analysis data found</h4>
            <button className="eco-btn mt-3" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </div>
      </>
    );
  }

  const {
    climate_status,
    leaf_analysis,
    soil_analysis,
    water_analysis
  } = state;

  const leaf_health = leaf_analysis?.label;
  const leaf_confidence = leaf_analysis?.confidence;

  return (
    <>
      <Navbar />

      {/* ================= TOP SUMMARY ================= */}
      <div className="container mt-4 mb-4">
        <div
          className="glass-box p-4 text-center"
          style={{
            background: "linear-gradient(135deg, #FFE8CC, #FFF3E0)"
          }}
        >
          <h6 className="text-muted mb-1">
            Overall Environmental Condition
          </h6>
          <h2 className="fw-bold text-warning">
            {climate_status || "Environmental Risk Detected"}
          </h2>
        </div>
      </div>


      {/* ================= NATURE AS SENSOR CARDS ================= */}
      <div className="container mb-5">
        <div className="row">

          {/* 🍃 LEAF */}
          <div className="col-md-4 mb-4">
            <div className="glass-box p-4 h-100">
              <h5>🍃 Leaf Intelligence</h5>

              {leaf_health && (
                <span
                  className={`badge ${
                    leaf_health === "Healthy"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {leaf_health}
                </span>
              )}

              <p className="mt-3 mb-1 small">Confidence</p>

              {typeof leaf_confidence === "number" ? (
                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${leaf_confidence * 100}%`,
                      background:
                        leaf_health === "Healthy"
                          ? "linear-gradient(90deg, #66BB6A, #2E7D32)"
                          : "linear-gradient(90deg, #EF9A9A, #C62828)"
                    }}
                  >
                    {(leaf_confidence * 100).toFixed(1)}%
                  </div>
                </div>
              ) : (
                <p className="text-muted small">
                  Confidence not available
                </p>
              )}

              <p className="small text-muted mt-2">
                AI-based leaf stress detection
              </p>
            </div>
          </div>

          {/* 🌱 SOIL */}
          <div className="col-md-4 mb-4">
            <div className="glass-box p-4 h-100">
              <h5>🌱 Soil Intelligence</h5>

              {soil_analysis ? (
                <>
                  <p><strong>Condition:</strong> {soil_analysis.soil_condition}</p>
                  <p><strong>Moisture:</strong> {soil_analysis.moisture_level}</p>
                  <p><strong>Risk:</strong> {soil_analysis.risk}</p>
                </>
              ) : (
                <p className="text-muted small">
                  No soil data provided
                </p>
              )}
            </div>
          </div>

          {/* 💧 WATER */}
          <div className="col-md-4 mb-4">
            <div className="glass-box p-4 h-100">
              <h5>💧 Water Intelligence</h5>

              {water_analysis ? (
                <>
                  <p><strong>Quality:</strong> {water_analysis.water_quality}</p>
                  <p><strong>Pollution Risk:</strong> {water_analysis.pollution_risk}</p>
                </>
              ) : (
                <p className="text-muted small">
                  No water data provided
                </p>
              )}
            </div>
          </div>

        </div>
         
            {/* ================= ENVIRONMENT DETAILS ================= */}
     <div className="container">
  <div className="row">
    <div className="col-md-6 mb-4">
      <TemperatureDetails
        temperature={state.temperature}
        weather={state.context?.weather}
      />
    </div>

    <div className="col-md-6 mb-4">
      <AQIDetails
        aqi={state.aqi}
        pollutants={state.context?.pollutants}
      />
    </div>
  </div>
</div>


        {/* BACK BUTTON */}
        <div className="text-center mt-3">
          <button className="eco-btn" onClick={() => navigate("/")}>
            Back to Inputs
          </button>
        </div>
      </div>
    </>
  );
}

export default Results;
