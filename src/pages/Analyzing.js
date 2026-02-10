import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";

function Analyzing() {
  const navigate = useNavigate();
  const { state } = useLocation();

  useEffect(() => {
    // Simulate AI analysis delay
    const timer = setTimeout(() => {
      navigate("/results", { state });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate, state]);

  return (
    <>
      <Navbar />

      <div className="container text-center mt-5">
        <div className="analyze-glass-box p-5">

          <h3 className="mb-3">Analyzing Natural Indicators</h3>

          <p className="text-muted mb-4">
            Interpreting natural stress signals using computer vision,
            machine learning, and environmental reasoning models
          </p>


          {/* LOADING SPINNER */}
          {/* <div className="spinner-border text-success mb-4" role="status">
            <span className="sr-only">Loading...</span>
          </div> */}
          <div className="eco-loader mb-4"></div>
              <div className="ai-stages">
  <span>Scanning patterns</span>
  <span>Detecting anomalies</span>
  <span>Reasoning environmental signals</span>
</div>
       <div className="eco-icons">
  <div className="eco-icon leaf">🍃</div>
  <div className="eco-icon soil">🌱</div>
  <div className="eco-icon water">💧</div>
</div>


          <p className="small text-muted">
            This may take a few seconds
          </p>

        </div>
      </div>
    </>
  );
}

export default Analyzing;
