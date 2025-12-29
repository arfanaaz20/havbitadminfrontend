// import axios from "axios";

// const API = axios.create({
//   baseURL: "https://havbitbackend.vercel.app/api",
// });

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("vendorToken");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default API;






import axios from "axios";

// Axios instance
const API = axios.create({
  baseURL: "https://havbitbackend.vercel.app/api", // backend base URL
});

// Request interceptor to add JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("vendorToken"); // JWT token stored in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
