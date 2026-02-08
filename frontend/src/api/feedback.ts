import { apiClient, request } from "./client";

export const listMyFeedback = () =>
  request<Record<string, unknown>[]>(apiClient.get("/feedback/me"));

export const listListingFeedback = (listingId: string) =>
  request<Record<string, unknown>[]>(apiClient.get(`/feedback/listing/${listingId}`));
