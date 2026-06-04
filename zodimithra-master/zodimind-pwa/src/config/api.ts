
const islocal = false;
export const WEBSITE_API_URL = islocal ? "http://zodiminds-backend.test/api" : "https://zodimithra.howincloud.com/api";
  


import axios from "axios";

const apiClient = axios.create({
    baseURL: WEBSITE_API_URL,
    headers: {
      Accept: "application/json",
    },
  });

  apiClient.interceptors.request.use(
    async (config) => {
      try {
        const { store } = await import("@/store/index");
        const state = store.getState();
        const token = state.auth?.user?.token;
        
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (error) {
        console.log(error);
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  
  apiClient.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  
  export default apiClient;
