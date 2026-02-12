export interface FeedbackForm {
  listing_id: string;
  rating: number;
  comments?: string | null;
}

export interface FeedbackResponse extends FeedbackForm {
  id: string;
  username?: string | null;
  submitted_at?: string | null;
}

export interface ListingBase {
  title?: string | null;
  description?: string | null;
  price_FCFA?: number | null;
  price_usd?: number | null;
  location?: string | null;
  rooms?: number | null;
  area_m2?: number | null;
  image_url?: string | null;
  gallery?: string[] | null;
  listing_url?: string | null;
  property_type?: string | null;
  status?: string | null;
}

export interface ListingCreate extends ListingBase {
  title: string;
}

export interface ListingUpdate extends ListingBase {}

export interface ListingResponse extends ListingBase {
  id: string;
  created_at?: string | null;
  updated_at?: string | null;
  owner_username?: string | null;
  approval_status?: "pending" | "approved" | "rejected" | null;
  reviewed_by?: string | null;
  review_notes?: string | null;
  reviewed_at?: string | null;
}

export interface ListingApprovalUpdate {
  decision: "approved" | "rejected";
  review_notes?: string | null;
}

export interface VRHotspot {
  title: string;
  description?: string | null;
  image_url?: string | null;
  position?: number[] | null;
}

export interface VRSceneCreate {
  listing_id: string;
  title?: string | null;
  hotspots?: VRHotspot[];
  environment?: string | null;
  lighting?: string | null;
}

export interface VRSceneResponse extends VRSceneCreate {
  id: string;
  created_at?: string | null;
}

export interface OfferCreate {
  listing_id: string;
  offer_price?: number | null;
  currency?: string | null;
  closing_date?: string | null;
  contingencies?: string | null;
  deposit_amount?: number | null;
  deposit_method?: string | null;
}

export interface OfferUpdate {
  status?: string | null;
  notes?: string | null;
}

export interface OfferResponse extends OfferCreate {
  id: string;
  buyer_username?: string | null;
  status?: string | null;
  created_at?: string | null;
}

export interface CounterOfferCreate {
  offer_id: string;
  purchase_price?: number | null;
  closing_date?: string | null;
  contingency_period?: string | null;
  seller_notes?: string | null;
}

export interface CounterOfferResponse extends CounterOfferCreate {
  id: string;
  created_at?: string | null;
}

export interface AppointmentCreate {
  listing_id: string;
  scheduled_for: string;
  notes?: string | null;
}

export interface AppointmentResponse extends AppointmentCreate {
  id: string;
  status?: string | null;
  created_at?: string | null;
}

export interface ConversationCreate {
  listing_id?: string | null;
  participants?: string[];
  buyer_username?: string | null;
  agent_username?: string | null;
}

export interface ConversationResponse extends ConversationCreate {
  id: string;
  participants: string[];
  last_message?: string | null;
  updated_at?: string | null;
}

export interface MessageCreate {
  conversation_id?: string | null;
  listing_id?: string | null;
  recipient_username?: string | null;
  message: string;
}

export interface MessageResponse extends MessageCreate {
  id: string;
  sender_username?: string | null;
  created_at?: string | null;
}

export interface PaymentCreate {
  listing_id: string;
  amount: number;
  currency?: string | null;
  method?: string | null;
  purpose?: string | null;
}

export interface PaymentResponse extends PaymentCreate {
  id: string;
  status: string;
  checkout_url?: string | null;
  reservation_code?: string | null;
  created_at?: string | null;
}

export interface ClosingTask {
  id: string;
  title: string;
  due_date?: string | null;
  status?: string | null;
}

export interface ClosingChecklistCreate {
  listing_id: string;
  tasks: ClosingTask[];
}

export interface ClosingChecklistResponse extends ClosingChecklistCreate {
  id: string;
  created_at?: string | null;
}

export interface AnalyticsEventCreate {
  listing_id: string;
  event_type: string;
  source?: string | null;
  duration_seconds?: number | null;
}
