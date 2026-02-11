import { apiClient, request } from "./client";
import type { FeedbackForm } from "./types";

export const listMyFeedback = () =>
  request<Record<string, unknown>[]>(apiClient.get("/feedback/me"));

export const listListingFeedback = (listingId: string) =>
  request<Record<string, unknown>[]>(apiClient.get(`/feedback/listing/${listingId}`));

export const submitFeedback = (payload: FeedbackForm) =>
  request<{ message: string; feedback_id: string }>(apiClient.post("/feedback", payload));
