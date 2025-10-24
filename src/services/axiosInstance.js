import axios from "axios";

let baseURL;
if (import.meta.env.DEV) {
  console.log("instance", import.meta.env);
  baseURL = import.meta.env.VITE_BASE_URL_DEV;
} else {
  baseURL = import.meta.env.VITE_BASE_URL_PRO;
}

const axiosInstance = axios.create({
  baseURL,
  timeout: 1000,
  headers: { "X-Custom-Header": "Hamada" },
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  function (config) {
    console.log("🚀 ~ config:", config);
    // Do something before request is sent
    // get token from cookie
    const token = "userToken:354126sdg5612454sfdhg_sdghsdfh14sdh4215";
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
  { synchronous: true, runWhen: () => {} /* This function returns true */ }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  function onFulfilled(response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data

    return { ...response, CustomResponse: "Hello From Axios Interceptor" };
  },
  function onRejected(error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  }
);

export default axiosInstance;
