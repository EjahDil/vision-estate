import { useState } from "react";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import RecommendationPanel from "../../components/ai/RecommendationPanel";
import { listListings, upsertVrScene } from "../../api/listings";
import type { VRSceneCreate } from "../../api/types";
import { personalizeExperience } from "../../api/ai";
import { useApi, useMutation } from "../../hooks/useApi";
import DashboardShell from "../../components/layout/DashboardShell";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";

const VRConfigurator = () => {
  const [query, setQuery] = useState("");
  const [listingId, setListingId] = useState("");
  const { data: listings } = useApi(() => listListings({ location: query || undefined }), [query]);
  const { data: personalization } = useApi(() => personalizeExperience(), []);
  const { mutate, isLoading } = useMutation((payload: VRSceneCreate) =>
    upsertVrScene(payload.listing_id, payload)
  );
  const [message, setMessage] = useState<string | null>(null);
  const segments = Array.isArray((personalization as { segments?: string[] })?.segments)
    ? ((personalization as { segments?: string[] }).segments as string[])
    : [];

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav}>
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">VR Scene Configurator</h2>
          <Button variant="accent">New Listing</Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[2.5fr_1fr]">
          <Card className="p-6">
            <Input
              placeholder="Search for property"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <Input
              label="Listing ID"
              placeholder="Listing ID"
              value={listingId}
              onChange={(event) => setListingId(event.target.value)}
            />
            <div className="mt-4 h-72 rounded-xl bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400" />
            <div className="mt-4 flex justify-end">
              <Button
                onClick={async () => {
                  if (!listingId) {
                    setMessage("Listing ID is required.");
                    return;
                  }
                  setMessage(null);
                  try {
                    await mutate({
                      listing_id: listingId,
                      hotspots: [],
                      environment: "default",
                      lighting: "daylight"
                    });
                    setMessage("VR scene saved.");
                  } catch (err) {
                    setMessage(err instanceof Error ? err.message : "Unable to save configuration.");
                  }
                }}
                disabled={isLoading}
              >
                {isLoading ? "Saving..." : "Save Configuration"}
              </Button>
            </div>
            {message && <p className="mt-3 text-xs text-muted">{message}</p>}
            <div className="mt-4 space-y-2 text-sm text-muted">
              {(listings ?? []).map((listing) => (
                <div key={listing.id} className="rounded-md bg-surface px-3 py-2">
                  {listing.title ?? listing.id}
                </div>
              ))}
            </div>
          </Card>
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-sm font-semibold">Hotspot Configuration</h3>
              <div className="mt-4 space-y-4">
                <Input label="Hotspot Title" placeholder="Living Room" />
                <Input label="Hotspot Description" placeholder="Describe this space" />
                <Button variant="secondary" className="w-full">
                  Add Hotspot
                </Button>
              </div>
            </Card>
            <RecommendationPanel
              items={
                segments.length > 0
                  ? segments.map((segment) => `Prioritize ${segment} segment in VR walkthroughs.`)
                  : [
                      "Suggest panoramic hotspot for ocean view.",
                      "Add ambient lighting preset for evening tours.",
                      "Highlight AI-predicted buyer favorite room first."
                    ]
              }
            />
          </div>
        </div>
      </section>
    </DashboardShell>
  );
};

export default VRConfigurator;
