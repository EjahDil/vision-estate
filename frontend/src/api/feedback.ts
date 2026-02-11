import { apiClient, request } from "./client";
import type { FeedbackForm, FeedbackResponse } from "./types";

export const listMyFeedback = () =>
  request<FeedbackResponse[]>(apiClient.get("/feedback/me"));

export const listListingFeedback = (listingId: string) =>
  request<FeedbackResponse[]>(apiClient.get(`/feedback/listing/${listingId}`));

export const submitFeedback = (payload: FeedbackForm) =>
  request<{ message: string; feedback_id: string }>(apiClient.post("/feedback", payload));
