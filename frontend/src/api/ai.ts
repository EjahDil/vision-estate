import { apiClient, request } from "./client";

export const recommendListings = (payload: Record<string, unknown> = {}) =>
  request<Record<string, unknown>>(apiClient.post("/ai/recommendations/listings", payload));

export const recommendAgents = (payload: Record<string, unknown> = {}) =>
  request<Record<string, unknown>>(apiClient.post("/ai/recommendations/agents", payload));

export const personalizeExperience = (payload: Record<string, unknown> = {}) =>
  request<Record<string, unknown>>(apiClient.post("/ai/personalize", payload));
