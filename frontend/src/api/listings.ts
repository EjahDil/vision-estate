import { apiClient, request } from "./client";
import type {
  ListingCreate,
  ListingResponse,
  ListingUpdate,
  VRSceneCreate,
  VRSceneResponse
} from "./types";

export interface ListingFilters {
  limit?: number;
  location?: string;
  min_price?: number;
  max_price?: number;
  rooms?: number;
  status?: string;
}

export const listListings = (filters: ListingFilters = {}) =>
  request<ListingResponse[]>(apiClient.get("/listings", { params: filters }));

export const getListing = (listingId: string) =>
  request<ListingResponse>(apiClient.get(`/listings/${listingId}`));

export const createListing = (payload: ListingCreate) =>
  request<ListingResponse>(apiClient.post("/listings", payload));

export const updateListing = (listingId: string, payload: ListingUpdate) =>
  request<ListingResponse>(apiClient.patch(`/listings/${listingId}`, payload));

export const deleteListing = (listingId: string) =>
  request<{ status?: string }>(apiClient.delete(`/listings/${listingId}`));

export const saveListing = (listingId: string) =>
  request<{ status?: string }>(apiClient.post(`/listings/${listingId}/save`));

export const listSavedListings = () =>
  request<ListingResponse[]>(apiClient.get("/listings/saved/me"));

export const getVrScene = (listingId: string) =>
  request<VRSceneResponse>(apiClient.get(`/listings/${listingId}/vr`));

export const upsertVrScene = (listingId: string, payload: VRSceneCreate) =>
  request<VRSceneResponse>(apiClient.post(`/listings/${listingId}/vr`, payload));
