// function WaterUpload({ setWaterFile }) {
//   return (
//     <div className="input-card water">
//       <div style={{ fontSize: "2.5rem" }}>💧</div>
//       <h6 className="mt-2">Water Intelligence</h6>
//       <p className="small">Upload water body image to assess quality</p>
//       <input
//         type="file"
//         className="form-control mt-2"
//         accept="image/*"
//         onChange={(e) => setWaterFile(e.target.files[0])}
//       />
//     </div>
//   );
// }

// export default WaterUpload;


import React, { useState } from "react";

function WaterUpload({ setWaterFile }) {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setWaterFile(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="input-card water">
      <div style={{ fontSize: "2.5rem" }}>💧</div>

      <h6 className="mt-2">Water Intelligence</h6>
      <p className="small">Upload water body image to detect turdity & contamination</p>

      {/* Hidden input */}
      <input
        type="file"
        accept="image/*"
        id="water-upload"
        className="file-input"
        onChange={handleChange}
      />

      {/* Custom button */}
      <label htmlFor="water-upload" className="upload-btn">
        Upload File
      </label>

      {/* Image preview */}
      {preview && (
        <div className="image-preview mt-3">
          <img src={preview} alt="Water preview" />
        </div>
      )}
    </div>
  );
}

export default WaterUpload;
