import { apiClient, request } from "./client";
import type {
  CounterOfferCreate,
  CounterOfferResponse,
  OfferCreate,
  OfferResponse,
  OfferUpdate
} from "./types";

export const createOffer = (payload: OfferCreate) =>
  request<OfferResponse>(apiClient.post("/offers", payload));

export const listOffers = (mine = true) =>
  request<OfferResponse[]>(apiClient.get("/offers", { params: { mine } }));

export const getOffer = (offerId: string) =>
  request<OfferResponse>(apiClient.get(`/offers/${offerId}`));

export const updateOffer = (offerId: string, payload: OfferUpdate) =>
  request<OfferResponse>(apiClient.patch(`/offers/${offerId}`, payload));

export const createCounterOffer = (offerId: string, payload: CounterOfferCreate) =>
  request<CounterOfferResponse>(apiClient.post(`/offers/${offerId}/counter`, payload));

export const getCounterOffer = (offerId: string) =>
  request<CounterOfferResponse>(apiClient.get(`/offers/${offerId}/counter`));

export const listCounterOffers = (offerId: string) =>
  request<CounterOfferResponse[]>(apiClient.get(`/offers/${offerId}/counters`));
