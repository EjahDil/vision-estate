import { apiClient, request } from "./client";
import type { ClosingChecklistCreate, ClosingChecklistResponse } from "./types";

export const createChecklist = (payload: ClosingChecklistCreate) =>
  request<ClosingChecklistResponse>(apiClient.post("/closings", payload));

export const getChecklist = (checklistId: string) =>
  request<ClosingChecklistResponse>(apiClient.get(`/closings/${checklistId}`));

export const updateClosingTask = (
  checklistId: string,
  taskId: string,
  status: string
) =>
  request<ClosingChecklistResponse>(
    apiClient.patch(`/closings/${checklistId}/tasks/${taskId}`, { status })
  );
