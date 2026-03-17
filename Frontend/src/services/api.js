import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const visualizeAlgorithm = (question) => {
  return API.post("/visualize", { question });
};

export const getAlgorithms = () => {
  return API.get("/algorithms");
};

export const runManualVisualization = (payload) => {
  return API.post("/visualize/manual", payload);
};