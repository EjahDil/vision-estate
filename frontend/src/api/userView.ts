import { apiClient, request } from "./client";
import type { FeedbackForm, ListingResponse } from "./types";

export const getPublicListings = () =>
  request<ListingResponse[]>(apiClient.get("/user-view/public-listings"));

export const getAuthenticatedListings = () =>
  request<ListingResponse[]>(apiClient.get("/user-view/listings"));

export const submitUserViewFeedback = (payload: FeedbackForm) =>
  request<{ message: string; feedback_id: string }>(apiClient.post("/user-view/feedback", payload));
