import axios, { AxiosRequestConfig, AxiosRequestHeaders } from "axios";

export const API_URL = import.meta.env.API_URL ?? import.meta.env.VITE_API_URL;

console.log("=================================");
console.log("API_URL:", API_URL);
console.log("=================================");

type ApiMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface ApiRequestOptions
  extends Omit<AxiosRequestConfig, "method" | "data"> {
  body?: any;
}

// Instance Axios
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Interceptor pour ajouter le token automatiquement
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token) {
    config.headers = (config.headers || {}) as AxiosRequestHeaders;
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fonction centrale
async function apiRequest<T>(
  url: string,
  method: ApiMethod,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { body, headers, ...rest } = options;

  const config: AxiosRequestConfig = {
    url,
    method,
    headers,
    ...rest,
  };

  if (body) {
    // Si body est FormData, on laisse Axios gérer le Content-Type automatiquement
    config.data = body instanceof FormData ? body : JSON.stringify(body);

    if (!(body instanceof FormData)) {
      config.headers = {
        "Content-Type": "application/json",
        ...headers,
      };
    }
  }

  try {
    const response = await axiosInstance.request<T>(config);
    return response.data;
  } catch (err: any) {
    // Même gestion d'erreur que ton fetch
    throw new Error(
      err.response?.data?.message || err.message || "API request failed"
    );
  }
}

// Wrapper pratique, mêmes signatures que ton ancien fetch
export const reactApi = {
  get: <T>(url: string, options?: ApiRequestOptions) =>
    apiRequest<T>(url, "GET", options),
  post: <T>(url: string, body?: any, options?: ApiRequestOptions) =>
    apiRequest<T>(url, "POST", { ...options, body }),
  put: <T>(url: string, body?: any, options?: ApiRequestOptions) =>
    apiRequest<T>(url, "PUT", { ...options, body }),
  patch: <T>(url: string, body?: any, options?: ApiRequestOptions) =>
    apiRequest<T>(url, "PATCH", { ...options, body }),
  delete: <T>(url: string, options?: ApiRequestOptions) =>
    apiRequest<T>(url, "DELETE", options),
};
