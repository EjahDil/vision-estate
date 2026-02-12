import { apiClient, request } from "./client";
import type {
  ListingApprovalUpdate,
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

export interface UploadedListingImage {
  filename: string;
  url: string;
}

export const listListings = (filters: ListingFilters = {}) =>
  request<ListingResponse[]>(apiClient.get("/listings", { params: filters }));

export const listMyListings = (filters: ListingFilters = {}) =>
  request<ListingResponse[]>(apiClient.get("/listings/mine", { params: filters }));

export const getListing = (listingId: string) =>
  request<ListingResponse>(apiClient.get(`/listings/${listingId}`));

// export const createListing = (payload: ListingCreate) =>
//   request<ListingResponse>(apiClient.post("/listings", payload));


export const createListing = async (payload: {
  title: string;
  location?: string;
  price_FCFA?: number;
  property_type: string;
  status: string;
}): Promise<ListingResponse> => {
  const response = await apiClient.post<ListingResponse>("/listings", payload, {
    headers: { "Content-Type": "application/json" },
  });

  return response.data;
};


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

export const listPendingListings = (limit = 100) =>
  request<ListingResponse[]>(apiClient.get("/listings/admin/pending", { params: { limit } }));

// export const reviewListing = (listingId: string, payload: ListingApprovalUpdate) =>
//   request<ListingResponse>(apiClient.patch(`/listings/admin/${listingId}/approval`, payload));

export const reviewListing = (listingId: string, payload: ListingApprovalUpdate) =>
  request<ListingResponse>(apiClient.patch(`/listings/admin/${listingId}/approval`, {
    status: payload.decision === "approved" ? "approved" : "rejected",
    published: payload.decision === "approved"
  }));


export const uploadListingImage = (image: File) => {
  const formData = new FormData();
  formData.append("image", image);
  return request<UploadedListingImage>(
    apiClient.post("/listings/images/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
  );
};
