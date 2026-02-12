import type { ListingResponse } from "../api/types";
import { formatCurrency } from "./format";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80";
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000").replace(/\/$/, "");

export const resolveListingImageUrl = (image?: string | null) => {
  if (!image) {
    return null;
  }
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  if (image.startsWith("/")) {
    return `${API_BASE_URL}${image}`;
  }
  return `${API_BASE_URL}/static/images/${image}`;
};

export const getListingImage = (listing: ListingResponse) =>
  resolveListingImageUrl(listing.image_url) ||
  resolveListingImageUrl(listing.gallery?.[0]) ||
  FALLBACK_IMAGE;

export const getListingPrice = (listing: ListingResponse) => {
  if (listing.price_usd) {
    return {
      label: formatCurrency(listing.price_usd, "USD"),
      currency: "USD",
      value: listing.price_usd
    };
  }
  if (listing.price_FCFA) {
    return {
      label: formatCurrency(listing.price_FCFA, "XOF"),
      currency: "XOF",
      value: listing.price_FCFA
    };
  }
  return { label: "Price on request", currency: null, value: null };
};

export const mapListingToCard = (listing: ListingResponse) => {
  const price = getListingPrice(listing);
  return {
    id: listing.id,
    title: listing.title ?? "Untitled Listing",
    location: listing.location ?? "Location TBD",
    price: price.value ?? price.label,
    currency: price.currency ?? undefined,
    image: getListingImage(listing)
  };
};
