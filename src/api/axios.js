import axios from "axios";

export const userAPI = axios.create({
  baseURL: "http://localhost:3001/api",
  timeout: 5000,
});
