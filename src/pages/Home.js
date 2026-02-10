// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Navbar from "../components/layout/Navbar";
// import LeafUpload from "../components/inputs/LeafUpload";
// import SoilUpload from "../components/inputs/SoilUpload";
// import WaterUpload from "../components/inputs/WaterUpload";
// import ContextInfo from "../components/common/ContextInfo";

// import { analyzeEnvironment } from "../services/api";

// function Home() {
//   const navigate = useNavigate();

//   // STATE
//   const [leafFile, setLeafFile] = useState(null);

//   // HANDLE ANALYSIS
//   const handleAnalyze = async () => {
//     if (!leafFile) {
//       alert("Please upload a leaf image to proceed");
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("leaf_image", leafFile);
//       formData.append("temperature", 36); // mock context (for now)
//       formData.append("aqi", 120);

//       // Call backend ML API
//       const result = await analyzeEnvironment(formData);

//       // Show analyzing screen briefly
//       navigate("/analyzing");

//       // Navigate to results with backend response
//       setTimeout(() => {
//         navigate("/results", { state: result });
//       }, 2000);

//     } catch (error) {
//       console.error(error);
//       alert("Environmental analysis failed. Please try again.");
//     }
//   };

//   return (
//     <>
//       {/* NAVBAR */}
//       <Navbar />

//       {/* HERO SECTION */}
//       <div className="hero">
//         <h1>EcoVision</h1>
//         <p>
//           Turning <strong>nature itself</strong> into an intelligent sensor <br />
//           for climate & habitat intelligence
//         </p>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="container mb-5">
//         <div className="glass-box">

//           {/* TITLE */}
//           <h4 className="text-center mb-2">
//             Nature-as-a-Sensor Inputs
//           </h4>
//           <p className="text-center text-muted mb-5">
//             Upload natural indicators to analyze environmental health without physical sensors
//           </p>

//           {/* INPUT UPLOADS */}
//           <div className="row text-center mb-5">
//             <div className="col-md-4 mb-4">
//               <LeafUpload setLeafFile={setLeafFile} />
//             </div>

//             <div className="col-md-4 mb-4">
//               <SoilUpload />
//             </div>

//             <div className="col-md-4 mb-4">
//               <WaterUpload />
//             </div>
//           </div>

//           {/* CONTEXT INTELLIGENCE */}
//           <ContextInfo />

//           {/* ANALYZE BUTTON */}
//           <div className="text-center mt-4">
//             <button className="eco-btn" onClick={handleAnalyze}>
//               Analyze Environment
//             </button>
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }

// export default Home;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Navbar from "../components/layout/Navbar";
// import LeafUpload from "../components/inputs/LeafUpload";
// import SoilUpload from "../components/inputs/SoilUpload";
// import WaterUpload from "../components/inputs/WaterUpload";
// import ContextInfo from "../components/common/ContextInfo";

// import { analyzeEnvironment } from "../services/api";

// function Home() {
//   const navigate = useNavigate();

//   const [leafFile, setLeafFile] = useState(null);
//   const [soilFile, setSoilFile] = useState(null);
//   const [waterFile, setWaterFile] = useState(null);

//   const handleAnalyze = async () => {
//     if (!leafFile) {
//       alert("Please upload a leaf image");
//       return;
//     }

//     try {
//       const formData = new FormData();

//       formData.append("leaf_image", leafFile);
//       if (soilFile) formData.append("soil_image", soilFile);
//       if (waterFile) formData.append("water_image", waterFile);

//       formData.append("temperature", 36);
//       formData.append("aqi", 120);

//       const result = await analyzeEnvironment(formData);
//       console.log("API RESULT:", result);

//       navigate("/analyzing");

//       setTimeout(() => {
//         navigate("/results", { state: result });
//       }, 2000);

//     } catch (err) {
//       console.error(err);
//       alert("Environmental analysis failed");
//     }
//   };
//   const handleContextReady = (data) => {
//   console.log("Context received:", data);
// };


//   return (
//     <>
//       <Navbar />

//       <div className="hero">
//         <h1>EcoVision</h1>
//         <p>
//           Turning nature itself into an intelligent sensor for climate & habitat insights
//         </p>
//       </div>

//       <div className="container mb-5">
//         <div className="glass-box">

//           <h4 className="text-center mb-2">Nature-as-a-Sensor Inputs</h4>
//           <p className="text-center text-muted mb-5">
//             Upload natural indicators leaf,soil and water to analyze environmental health.
//           </p>

//           <div className="row text-center mb-5">
//             <div className="col-md-4 mb-4">
//               <LeafUpload setLeafFile={setLeafFile} />
//             </div>

//             <div className="col-md-4 mb-4">
//               <SoilUpload setSoilFile={setSoilFile} />
//             </div>

//             <div className="col-md-4 mb-4">
//               <WaterUpload setWaterFile={setWaterFile} />
//             </div>
//           </div>

//           <ContextInfo onContextReady={handleContextReady} />


//           <div className="text-center mt-4">
//             <button className="eco-btn" onClick={handleAnalyze}>
//               Analyze Environment
//             </button>
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }

// export default Home;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Navbar from "../components/layout/Navbar";
// import LeafUpload from "../components/inputs/LeafUpload";
// import SoilUpload from "../components/inputs/SoilUpload";
// import WaterUpload from "../components/inputs/WaterUpload";
// import ContextInfo from "../components/common/ContextInfo";

// import { analyzeEnvironment } from "../services/api";

// function Home() {
//   const navigate = useNavigate();

//   // ================= STATE =================
//   const [leafFile, setLeafFile] = useState(null);
//   const [soilFile, setSoilFile] = useState(null);
//   const [waterFile, setWaterFile] = useState(null);
//   const [contextData, setContextData] = useState(null);

//   // ================= CONTEXT HANDLER =================
//   const handleContextReady = (data) => {
//     console.log("Context received in Home:", data);
//     setContextData(data);
//   };

//   // ================= ANALYZE =================
//   const handleAnalyze = async () => {
//     if (!leafFile) {
//       alert("Please upload a leaf image");
//       return;
//     }

//     if (!contextData) {
//       alert("Environmental context not ready yet. Please wait.");
//       return;
//     }

//     try {
//       const formData = new FormData();

//       // Images
//       formData.append("leaf_image", leafFile);
//       if (soilFile) formData.append("soil_image", soilFile);
//       if (waterFile) formData.append("water_image", waterFile);

//       // ✅ FORCE NUMBERS (IMPORTANT)
//       formData.append("temperature", Number(contextData.temperature));
//       formData.append("aqi", Number(contextData.aqi));

//       formData.append(
//         "context",
//         JSON.stringify({
//           weather: contextData.weather,
//           pollutants: contextData.pollutants
//         })
//       );

//       console.log(
//         "Sending to backend →",
//         contextData.temperature,
//         typeof contextData.temperature,
//         contextData.aqi,
//         typeof contextData.aqi
//       );

//       const result = await analyzeEnvironment(formData);
//       console.log("API RESULT:", result);

//       // ✅ SINGLE SAFE NAVIGATION
//       navigate("/results", { state: result });

//     } catch (err) {
//       console.error(err);
//       alert("Environmental analysis failed");
//     }
//   };

//   return (
//     <>
//       <Navbar />

//       {/* HERO */}
//       <div className="hero">
//         <h1>EcoVision</h1>
//         <p>
//           Turning nature itself into an intelligent sensor for
//           climate & habitat insights
//         </p>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="container mb-5">
//         <div className="glass-box">

//           <h4 className="text-center mb-2">
//             Nature-as-a-Sensor Inputs
//           </h4>
//           <p className="text-center text-muted mb-5">
//             Upload natural indicators (leaf, soil, water) to analyze
//             environmental health
//           </p>

//           <div className="row text-center mb-5">
//             <div className="col-md-4 mb-4">
//               <LeafUpload setLeafFile={setLeafFile} />
//             </div>

//             <div className="col-md-4 mb-4">
//               <SoilUpload setSoilFile={setSoilFile} />
//             </div>

//             <div className="col-md-4 mb-4">
//               <WaterUpload setWaterFile={setWaterFile} />
//             </div>
//           </div>

//           {/* REAL-TIME CONTEXT */}
//           <ContextInfo onContextReady={handleContextReady} />

//           <div className="text-center mt-4">
//             <button className="eco-btn" onClick={handleAnalyze}>
//               Analyze Environment
//             </button>
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }

// export default Home;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import LeafUpload from "../components/inputs/LeafUpload";
import SoilUpload from "../components/inputs/SoilUpload";
import WaterUpload from "../components/inputs/WaterUpload";
import ContextInfo from "../components/common/ContextInfo";

import  analyzeEnvironment  from "../services/api";

console.log("TYPEOF analyzeEnvironment:", typeof analyzeEnvironment);


function Home() {
  const navigate = useNavigate();

  // ================= STATE =================
  const [leafFile, setLeafFile] = useState(null);
  const [soilFile, setSoilFile] = useState(null);
  const [waterFile, setWaterFile] = useState(null);
  const [contextData, setContextData] = useState(null);

  // ================= CONTEXT HANDLER =================
  const handleContextReady = (data) => {
    console.log("Context received in Home:", data);
    setContextData(data);
  };

  // ================= ANALYZE =================
  const handleAnalyze = async () => {
    if (!leafFile) {
      alert("Please upload a leaf image");
      return;
    }

    if (!contextData) {
      alert("Environmental context not ready yet. Please wait.");
      return;
    }

    try {
      const formData = new FormData();

      // ✅ FILES
      formData.append("leaf_image", leafFile);
      if (soilFile) formData.append("soil_image", soilFile);
      if (waterFile) formData.append("water_image", waterFile);

      // ✅ FORCE NUMBERS (CRITICAL)
      formData.append("temperature", Number(contextData.temperature));
      formData.append("aqi", Number(contextData.aqi));

      // ✅ CONTEXT JSON
      formData.append(
        "context",
        JSON.stringify({
          weather: contextData.weather,
          pollutants: contextData.pollutants
        })
      );

      // 🧪 DEBUG (keep for now)
      console.log("DEBUG SEND →", {
        leafFile,
        temperature: contextData.temperature,
        tempType: typeof contextData.temperature,
        aqi: contextData.aqi,
        aqiType: typeof contextData.aqi
      });

      const result = await analyzeEnvironment(formData);
      console.log("API RESULT:", result);

      // ✅ SINGLE SAFE NAVIGATION
      navigate("/results", { state: result });

    } catch (err) {
      console.error(err);
      alert("Environmental analysis failed");
    }
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="hero">
        <h1>EcoVision</h1>
        <p>
          Turning nature itself into an intelligent sensor for
          climate & habitat insights
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="container mb-5">
        <div className="glass-box">

          <h4 className="text-center mb-2">
            Nature-as-a-Sensor Inputs
          </h4>
          <p className="text-center text-muted mb-5">
            Upload natural indicators (leaf, soil, water) to analyze
            environmental health
          </p>

          <div className="row text-center mb-5">
            <div className="col-md-4 mb-4">
              <LeafUpload setLeafFile={setLeafFile} />
            </div>

            <div className="col-md-4 mb-4">
              <SoilUpload setSoilFile={setSoilFile} />
            </div>

            <div className="col-md-4 mb-4">
              <WaterUpload setWaterFile={setWaterFile} />
            </div>
          </div>

          {/* 🌍 REAL-TIME CONTEXT */}
          <ContextInfo onContextReady={handleContextReady} />

          <div className="text-center mt-4">
            <button className="eco-btn" onClick={handleAnalyze}>
              Analyze Environment
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
