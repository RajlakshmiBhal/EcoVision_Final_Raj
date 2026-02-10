// export async function analyzeEnvironment(formData) {
//   const response = await fetch("http://127.0.0.1:8000/analyze", {
//     method: "POST",
//     body: formData
//     // ❌ DO NOT set Content-Type manually
//   });

//   if (!response.ok) {
//     throw new Error("Environmental analysis failed. Please try again.");
//   }

//   return await response.json();
// }


// src/services/api.js

// src/services/api.js

// src/services/api.js

const API_BASE_URL = "http://127.0.0.1:8000";

export default async function analyzeEnvironment(formData) {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Backend error:", errorText);
    throw new Error("Environmental analysis failed");
  }

  return await response.json();
}
