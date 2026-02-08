import axios, { AxiosError, AxiosResponse } from "axios";
import { loadSession } from "./session";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000").replace(
  /\/$/,
  ""
);

export const apiClient = axios.create({
  baseURL: API_BASE_URL
});

type ErrorPayload =
  | {
      detail?: string | { msg?: string }[];
      message?: string;
      error?: string;
    }
  | string
  | null
  | undefined;

const extractDetailMessage = (payload: ErrorPayload): string | null => {
  if (!payload) {
    return null;
  }
  if (typeof payload === "string") {
    return payload;
  }
  if (typeof payload.detail === "string") {
    return payload.detail;
  }
  if (Array.isArray(payload.detail)) {
    const message = payload.detail
      .map((item) => (item && typeof item.msg === "string" ? item.msg : ""))
      .filter(Boolean)
      .join(", ");
    if (message) {
      return message;
    }
  }
  if (typeof payload.message === "string") {
    return payload.message;
  }
  if (typeof payload.error === "string") {
    return payload.error;
  }
  return null;
};

const parseApiError = (error: unknown): string => {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : "Request failed";
  }

  const axiosError = error as AxiosError<ErrorPayload>;
  const statusText = axiosError.response?.statusText;
  const detailMessage = extractDetailMessage(axiosError.response?.data);

  return detailMessage || statusText || axiosError.message || "Request failed";
};

apiClient.interceptors.request.use((config) => {
  const session = loadSession();
  if (session?.accessToken) {
    config.headers = config.headers ?? {};
    const tokenType = session.tokenType || "bearer";
    config.headers.Authorization = `${tokenType} ${session.accessToken}`;
  }
  return config;
});

export const request = async <T>(
  promise: Promise<AxiosResponse<T>>
): Promise<T> => {
  try {
    const response = await promise;
    return response.data;
  } catch (error) {
    throw new Error(parseApiError(error));
  }
};
