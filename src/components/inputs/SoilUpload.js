// import React from "react";

// function SoilUpload({ setSoilFile }) {
//   const handleChange = (e) => {
//     setSoilFile(e.target.files[0]);
//   };

//   return (
//     <div className="input-card soil">
//       <div style={{ fontSize: "2.5rem" }}>🌱</div>
//       <h6 className="mt-2">Soil Intelligence</h6>
//       <p className="small">Moisture & texture analysis</p>

//       <input
//         type="file"
//         accept="image/*"
//         className="form-control mt-2"
//         onChange={handleChange}
//       />
//     </div>
//   );
// }

// export default SoilUpload;

import React, { useState } from "react";

function SoilUpload({ setSoilFile }) {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSoilFile(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="input-card soil">
      <div style={{ fontSize: "2.5rem" }}>🌱</div>

      <h6 className="mt-2">Soil Intelligence</h6>
      <p className="small">Upload soil body image to detect Moisture & texture </p>

      {/* Hidden input */}
      <input
        type="file"
        accept="image/*"
        id="soil-upload"
        className="file-input"
        onChange={handleChange}
      />

      {/* Custom button */}
      <label htmlFor="soil-upload" className="upload-btn">
        Upload File
      </label>

      {/* Image preview */}
      {preview && (
        <div className="image-preview mt-3">
          <img src={preview} alt="Soil preview" />
        </div>
      )}
    </div>
  );
}

export default SoilUpload;

