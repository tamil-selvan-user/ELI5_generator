import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const requestExplanation = async (topic, difficulty) => {
  const response = await api.post("/generate", { topic, difficulty });
  return response.data;
};

export const fetchHistory = async () => {
  const response = await api.get("/history");
  return response.data;
};

export default api;
