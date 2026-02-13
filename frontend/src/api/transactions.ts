import { apiClient, request } from "./client";

export interface PurchaseRequest {
  listing_id: string;
  payment_method?: string;
  identity_card: File;
  digital_signature: File;
  offer_price_FCFA?: number;
  message_to_agent?: string;
}

export interface RentalRequest {
  listing_id: string;
  rental_duration_months: number;
  payment_method?: string;
  identity_card: File;
  digital_signature: File;
  offer_price_FCFA?: number;
  message_to_agent?: string;
}


export type TransactionRequestType = "purchase" | "rental";

export interface TransactionRequest {
  id: string;
  type: TransactionRequestType;
  listing_id: string;
  payment_method: string;
  offer_price_FCFA?: number;
  rental_duration_months?: number;
  message_to_agent?: string;
  status: string;
  created_at?: string;
}

const buildFormData = <T extends Record<string, any>>(payload: T) => {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (value instanceof File) {
      formData.append(key, value);
    } else {
      formData.append(key, String(value));
    }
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

export const getTransactionRequests = (params?: {
  type?: "purchase" | "rental";
  status?: string;
}) => {
  return request<TransactionRequest[]>(
    apiClient.get("/transactions/requests", {
      params,
    })
  );
};
