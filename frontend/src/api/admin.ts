import { apiClient, request } from "./client";



export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: "admin" | "agent" | "user";
  created_at: string;
  "2fa_enabled": boolean;
}


export const listAdminUsers = async (): Promise<AdminUser[]> => {
  const res = await apiClient.get("/admin/users");
  return res.data;
};

export const getPlatformStats = () =>
  request<Record<string, unknown>>(apiClient.get("/admin/stats"));
