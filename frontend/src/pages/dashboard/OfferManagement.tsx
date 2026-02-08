import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import RecommendationPanel from "../../components/ai/RecommendationPanel";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const OfferManagement = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Offer Management</h2>
        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface">
              <tr className="text-muted">
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Offer Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {["Malibu Villa", "Manhattan Penthouse", "Aspen Retreat"].map((item) => (
                <tr key={item} className="border-t border-border/70">
                  <td className="px-4 py-4">{item}</td>
                  <td className="px-4 py-4">Ethan Carter</td>
                  <td className="px-4 py-4">$4,500,000</td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-surface px-2 py-1 text-xs">Pending</span>
                  </td>
                  <td className="px-4 py-4 text-primary">Review · Message · Accept/Reject</td>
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
          items={[
            "AI predicts 12% higher conversion if counter-offer responds within 24 hours.",
            "Suggested pricing band: $4.7M - $5.1M.",
            "Highlight VR engagement stats in responses."
          ]}
        />
      </div>
    </div>
  </DashboardShell>
);

export default OfferManagement;
