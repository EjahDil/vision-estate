import { apiClient, request } from "./client";
import type { AnalyticsEventCreate } from "./types";

export const getListingAnalytics = (listingId: string) =>
  request<Record<string, unknown>>(apiClient.get(`/analytics/listings/${listingId}`));

export const recordAnalyticsEvent = (payload: AnalyticsEventCreate) =>
  request<Record<string, unknown>>(apiClient.post("/analytics/listings/events", payload));

export const getAgentPerformance = () =>
  request<Record<string, unknown>>(apiClient.get("/analytics/agents/performance"));
