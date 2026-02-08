import { apiClient, request } from "./client";

export const getPlatformStats = () =>
  request<Record<string, unknown>>(apiClient.get("/admin/stats"));
