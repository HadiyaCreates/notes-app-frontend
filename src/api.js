import axios from "axios";

const API = axios.create({
  baseURL: "https://notes-app-backend-sandy.vercel.app/", // later replace with Vercel backend URL
});

// Attach token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
