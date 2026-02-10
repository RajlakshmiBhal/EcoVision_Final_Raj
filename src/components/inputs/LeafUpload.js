// import React from "react";

// function LeafUpload({ setLeafFile }) {
//   return (
//     <div className="input-card leaf">
//       <div style={{ fontSize: "2.5rem" }}>🍃</div>
//       <h6 className="mt-2">Leaf Intelligence</h6>
//       <p className="small">
//         Upload a leaf image to detect vegetation stress
//       </p>

//       <input
//         type="file"
//         accept="image/*"
//         className="form-control mt-2"
//         onChange={(e) => setLeafFile(e.target.files[0])}
//       />
//     </div>
//   );
// }

// export default LeafUpload;

import React, { useState } from "react";

function LeafUpload({ setLeafFile }) {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLeafFile(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="input-card leaf">
      <div style={{ fontSize: "2.5rem" }}>🍃</div>

      <h6 className="mt-2">Leaf Intelligence</h6>

      <p className="small">
        Upload a leaf image to detect vegetation stress
      </p>

      <input
  type="file"
  accept="image/*"
  id="leaf-upload"
  className="file-input"
  onChange={handleChange}
/>

<label htmlFor="leaf-upload" className="upload-btn">
  Upload File
</label>

     

      {/* 👇 Image preview appears after upload */}
      {preview && (
        <div className="image-preview mt-3">
          <img src={preview} alt="Leaf preview" />
        </div>
      )}
    </div>
  );
}

export default LeafUpload;

