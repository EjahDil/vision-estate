import { apiClient, request } from "./client";
import type {
  ConversationCreate,
  ConversationResponse,
  MessageCreate,
  MessageResponse
} from "./types";

export interface MessageFilters {
  conversation_id?: string;
  listing_id?: string;
}

export const createMessage = (payload: MessageCreate) =>
  request<MessageResponse>(apiClient.post("/messages", payload));

export const listMessages = (filters: MessageFilters = {}) =>
  request<MessageResponse[]>(apiClient.get("/messages", { params: filters }));

export const createConversation = (payload: ConversationCreate) =>
  request<ConversationResponse>(apiClient.post("/messages/conversations", payload));

export const listConversations = () =>
  request<ConversationResponse[]>(apiClient.get("/messages/conversations"));
