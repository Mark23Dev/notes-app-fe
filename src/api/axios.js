import axios from "axios";

const api = axios.create({
  baseURL: "https://notes-api-ja5m.onrender.com/api",
  withCredentials: true, // ✅ Include cookies automatically
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
