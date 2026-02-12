import { apiClient, request } from "./client";

export interface PurchaseRequest {
  listing_id: string;
  payment_method: string;
  identity_card: File;
  offer_price_FCFA?: number;
  message_to_agent?: string;
}

export interface RentalRequest {
  listing_id: string;
  rental_duration_months: number;
  payment_method: string;
  identity_card: File;
  offer_price_FCFA?: number;
  message_to_agent?: string;
}

const buildFormData = (payload: PurchaseRequest | RentalRequest | Record<string, unknown>) => {
  const formData = new FormData();
  Object.entries(payload as unknown as Record<string, unknown>).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }
    if (value instanceof File) {
      formData.append(key, value);
      return;
    }
    formData.append(key, String(value));
  });
  return formData;
};

export const submitPurchaseRequest = (payload: PurchaseRequest) => {
  const formData = buildFormData(payload);
  return request<Record<string, unknown>>(apiClient.post("/transactions/buy", formData));
};

export const submitRentalRequest = (payload: RentalRequest) => {
  const formData = buildFormData(payload);
  return request<Record<string, unknown>>(apiClient.post("/transactions/rent", formData));
};
