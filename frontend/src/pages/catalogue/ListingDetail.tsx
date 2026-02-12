// import { useEffect, useMemo, useState } from "react";
// import { useParams } from "react-router-dom";
// import AppShell from "../../components/layout/AppShell";
// import SectionHeader from "../../components/sections/SectionHeader";
// import Card from "../../components/ui/Card";
// import Button from "../../components/ui/Button";
// import LinkButton from "../../components/ui/LinkButton";
// import { getListing, saveListing } from "../../api/listings";
// import { recordAnalyticsEvent } from "../../api/analytics";
// import { useApi } from "../../hooks/useApi";
// import { getListingImage, getListingPrice } from "../../utils/listing";
// import { formatNumber } from "../../utils/format";

// const ListingDetail = () => {
//   const { id } = useParams();
//   const [actionMessage, setActionMessage] = useState<string | null>(null);
//   const { data: listing, isLoading, error, reload } = useApi(
//     () => (id ? getListing(id) : Promise.resolve(null)),
//     [id]
//   );

//   useEffect(() => {
//     if (!id) {
//       return;
//     }
//     recordAnalyticsEvent({ listing_id: id, event_type: "view", source: "detail" }).catch(() => {});
//   }, [id]);

//   const price = useMemo(() => (listing ? getListingPrice(listing) : null), [listing]);

//   const handleSave = async () => {
//     if (!id) {
//       return;
//     }
//     setActionMessage(null);
//     try {
//       await saveListing(id);
//       setActionMessage("Listing saved.");
//     } catch (err) {
//       setActionMessage(err instanceof Error ? err.message : "Unable to save listing.");
//     }
//   };

//   if (!id) {
//     return (
//       <AppShell>
//         <p className="text-sm text-muted">Select a listing to view details.</p>
//       </AppShell>
//     );
//   }

//   return (
//     <AppShell>
//       <div className="space-y-10">
//         <section className="overflow-hidden rounded-2xl border border-border bg-card">
//           <div
//             className="h-[360px] w-full bg-cover bg-center"
//             style={{
//               backgroundImage: `url(${listing ? getListingImage(listing) : ""})`
//             }}
//           />
//         </section>

//         {error && (
//           <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
//             {error} <button onClick={reload} className="font-semibold underline">Retry</button>
//           </div>
//         )}

//         {isLoading && <p className="text-sm text-muted">Loading listing details...</p>}

//         {listing && (
//           <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
//             <div className="space-y-6">
//               <SectionHeader title="About this property" />
//               <p className="text-sm text-muted">
//                 {listing.description || "Property details will be available shortly."}
//               </p>
//               <Card className="p-6">
//                 <h3 className="text-lg font-semibold">Key Features</h3>
//                 <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                   {[
//                     ["Rooms", listing.rooms ? String(listing.rooms) : "—"],
//                     ["Area", listing.area_m2 ? `${formatNumber(listing.area_m2)} m²` : "—"],
//                     ["Property Type", listing.property_type || "—"],
//                     ["Status", listing.status || "—"],
//                     ["Listing URL", listing.listing_url ? "Available" : "—"],
//                     ["Listing ID", listing.id]
//                   ].map(([label, value]) => (
//                     <div key={label} className="text-sm">
//                       <p className="text-muted">{label}</p>
//                       <p className="font-semibold text-ink">{value}</p>
//                     </div>
//                   ))}
//                 </div>
//               </Card>
//               <Card className="p-6">
//                 <h3 className="text-lg font-semibold">Location</h3>
//                 <div className="mt-4 h-56 rounded-lg bg-gradient-to-br from-slate-200 to-slate-300" />
//               </Card>
//             </div>

//             <Card className="p-6">
//               <p className="text-sm text-muted">{price?.label ?? "Price on request"}</p>
//               <h2 className="mt-1 text-2xl font-semibold">{listing.title}</h2>
//               <p className="mt-2 text-sm text-muted">{listing.location ?? "Location TBD"}</p>
//               <div className="mt-6 flex flex-col gap-3">
//                 <LinkButton
//                   to={`/messages?listingId=${listing.id}${listing.owner_username ? `&agent=${listing.owner_username}` : ""}`}
//                   label="Contact Agent"
//                 />
//                 <Button variant="secondary" onClick={handleSave}>Save Listing</Button>

//           <LinkButton
//           to="/vr-gallery"
//           label="VR-View"
//           variant="accent"
//           size="sm"
//         />
//               </div>
//               {actionMessage && <p className="mt-3 text-xs text-muted">{actionMessage}</p>}
//             </Card>
//           </section>
//         )}
//       </div>
//     </AppShell>
//   );
// };

// export default ListingDetail;


import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import LinkButton from "../../components/ui/LinkButton";
import { getListing, saveListing } from "../../api/listings";
import { recordAnalyticsEvent } from "../../api/analytics";
import { useApi } from "../../hooks/useApi";
import { getListingImage, getListingPrice } from "../../utils/listing";
import { formatNumber } from "../../utils/format";
import TrustBadge from "../../components/sections/TrustBadge";

const ListingDetail = () => {
  const { id } = useParams();
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const { data: listing, isLoading, error, reload } = useApi(
    () => (id ? getListing(id) : Promise.resolve(null)),
    [id]
  );
  const isVerified: boolean = listing && "verified" in listing ? Boolean(listing.verified) : true;



  useEffect(() => {
    if (!id) {
      return;
    }
    recordAnalyticsEvent({ listing_id: id, event_type: "view", source: "detail" }).catch(() => {});
  }, [id]);

  const price = useMemo(() => (listing ? getListingPrice(listing) : null), [listing]);

  const handleSave = async () => {
    if (!id) {
      return;
    }
    setActionMessage(null);
    try {
      await saveListing(id);
      setActionMessage("Listing saved.");
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : "Unable to save listing.");
    }
  };

  if (!id) {
    return (
      <AppShell>
        <p className="text-sm text-muted">Select a listing to view details.</p>
      </AppShell>
    );
  }


  return (
    <AppShell>
      <div className="space-y-10">
        <section className="overflow-hidden rounded-2xl border border-border bg-card relative">
              <div
                className="h-[360px] w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${listing ? getListingImage(listing) : ""})`
                }}
              />
                {isVerified && (
                  <div className="absolute bottom-4 right-4">
                    <TrustBadge compact />
                  </div>
                )}
                  </section>

        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
            {error} <button onClick={reload} className="font-semibold underline">Retry</button>
          </div>
        )}

        {isLoading && <p className="text-sm text-muted">Loading listing details...</p>}

        {listing && (
          <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6">
              <SectionHeader title="About this property" />
              <p className="text-sm text-muted">
                {listing.description || "Property details will be available shortly."}
              </p>
              <Card className="p-6">
                <h3 className="text-lg font-semibold">Key Features</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Rooms", listing.rooms ? String(listing.rooms) : "—"],
                    ["Area", listing.area_m2 ? `${formatNumber(listing.area_m2)} m²` : "—"],
                    ["Property Type", listing.property_type || "—"],
                    ["Status", listing.status || "—"],
                    ["Listing URL", listing.listing_url ? "Available" : "—"],
                    ["Listing ID", listing.id]
                  ].map(([label, value]) => (
                    <div key={label} className="text-sm">
                      <p className="text-muted">{label}</p>
                      <p className="font-semibold text-ink">{value}</p>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="text-lg font-semibold">Location</h3>
                <div className="mt-4 h-56 rounded-lg bg-gradient-to-br from-slate-200 to-slate-300" />
              </Card>
            </div>

            <Card className="p-6">
              <p className="text-sm text-muted">{price?.label ?? "Price on request"}</p>
              <h2 className="mt-1 text-2xl font-semibold">{listing.title}</h2>
              <p className="mt-2 text-sm text-muted">{listing.location ?? "Location TBD"}</p>
              <div className="mt-6 flex flex-col gap-3">
<<<<<<< HEAD
                 <LinkButton
                        to="/purchase-verification"
                        label="Contact Agent"
                      />
=======
                <LinkButton
                  to={`/messages?listingId=${listing.id}${listing.owner_username ? `&recipient=${listing.owner_username}` : ""}`}
                  label="Contact Agent"
                />
>>>>>>> ad66d6e6f5eac4822877c1864b1b76f82d70e5f2
                <Button variant="secondary" onClick={handleSave}>Save Listing</Button>

          <LinkButton
          to="/vr-gallery"
          label="VR-View"
          variant="accent"
        />
              </div>
              {actionMessage && <p className="mt-3 text-xs text-muted">{actionMessage}</p>}
            </Card>
          </section>
        )}
      </div>
    </AppShell>
  );
};

export default ListingDetail;
