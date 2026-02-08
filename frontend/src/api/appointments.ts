import { apiClient, request } from "./client";
import type { AppointmentCreate, AppointmentResponse } from "./types";

export const createAppointment = (payload: AppointmentCreate) =>
  request<AppointmentResponse>(apiClient.post("/appointments", payload));

export const listAppointments = () =>
  request<AppointmentResponse[]>(apiClient.get("/appointments"));

export const updateAppointment = (appointmentId: string, payload: Record<string, unknown>) =>
  request<AppointmentResponse>(apiClient.patch(`/appointments/${appointmentId}`, payload));
