import { Link } from "react-router-dom";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import RecommendationPanel from "../../components/ai/RecommendationPanel";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";
import { listOffers } from "../../api/offers";
import { recommendAgents } from "../../api/ai";
import { useApi } from "../../hooks/useApi";

const OfferManagement = () => {
  const { data: offers, isLoading, error } = useApi(() => listOffers(false), []);
  const { data: aiData } = useApi(() => recommendAgents(), []);
  const insights = Array.isArray((aiData as { insights?: string[] })?.insights)
    ? ((aiData as { insights?: string[] }).insights as string[])
    : [];

  return (
    <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Offer Management</h2>
          {error && <p className="text-xs text-rose-500">{error}</p>}
          {isLoading && <p className="text-sm text-muted">Loading offers...</p>}
          <Card className="overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface">
                <tr className="text-muted">
                  <th className="px-4 py-3">Listing</th>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Offer Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(offers ?? []).map((offer) => (
                  <tr key={offer.id} className="border-t border-border/70">
                    <td className="px-4 py-4">{offer.listing_id}</td>
                    <td className="px-4 py-4">{offer.buyer_username ?? "Buyer"}</td>
                    <td className="px-4 py-4">{offer.offer_price ?? "—"} {offer.currency ?? ""}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-surface px-2 py-1 text-xs">{offer.status ?? "pending"}</span>
                    </td>
                    <td className="px-4 py-4 text-primary">
                      <Link className="underline" to={`/offer-review/${offer.id}`}>Review</Link> · Message · Accept/Reject
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-sm font-semibold">Market Insights</h3>
            <div className="mt-4 space-y-3 text-sm text-muted">
              <div>
                <p>Average Offer Price</p>
                <p className="text-2xl font-semibold text-ink">$8,400,000</p>
              </div>
              <div>
                <p>Average List Price</p>
                <p className="text-2xl font-semibold text-ink">$9,200,000</p>
              </div>
            </div>
          </Card>
          <RecommendationPanel
            items={insights.length > 0 ? insights : [
              "AI predicts higher conversion if counter-offers respond within 24 hours.",
              "Suggested pricing band: $4.7M - $5.1M.",
              "Highlight VR engagement stats in responses."
            ]}
          />
        </div>
      </div>
    </DashboardShell>
  );
};

export default OfferManagement;
