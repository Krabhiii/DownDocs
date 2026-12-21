import axios from "axios";

const api = axios.create({ baseURL: "https://downdocs-api.onrender.com" });
export default api;
