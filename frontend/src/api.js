const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// Sends the code to the FastAPI backend and returns the analysis result.
export async function analyzeCode(code) {
  let response;

  try {
    response = await fetch(`${API_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
  } catch {
    throw new Error(
      "Cannot reach the backend. Make sure uvicorn is running on port 8000."
    );
  }

  if (!response.ok) {
    let message = `Server error (${response.status}).`;
    try {
      const data = await response.json();
      if (typeof data.detail === "string") {
        message = data.detail;
      } else if (response.status === 422) {
        message = "The code was rejected by the server (it may be too long).";
      }
    } catch {
      // The response was not JSON, so keep the default message.
    }
    throw new Error(message);
  }

  return response.json();
}