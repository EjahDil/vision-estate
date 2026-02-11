import type { ListingResponse } from "../api/types";
import { formatCurrency } from "./format";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80";

export const getListingImage = (listing: ListingResponse) =>
  listing.image_url || listing.gallery?.[0] || FALLBACK_IMAGE;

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

