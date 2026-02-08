import { apiClient, request } from "./client";
import type { PaymentCreate, PaymentResponse } from "./types";

export const createCheckout = (payload: PaymentCreate) =>
  request<PaymentResponse>(apiClient.post("/payments/checkout", payload));

export const getPayment = (paymentId: string) =>
  request<PaymentResponse>(apiClient.get(`/payments/${paymentId}`));

export const confirmCashPayment = (paymentId: string) =>
  request<{ status?: string }>(apiClient.post(`/payments/${paymentId}/confirm-cash`));

export const sendPaymentWebhook = (payload: Record<string, unknown>) =>
  request<{ status: string }>(apiClient.post("/payments/webhook", payload));
