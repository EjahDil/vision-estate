import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { getAgentPerformance } from "../../api/analytics";
import { useApi } from "../../hooks/useApi";

const AdminAgentPerformance = () => {
  const { data, isLoading, error } = useApi(() => getAgentPerformance(), []);

  const recentInquiries = Array.isArray(data?.recent_inquiries) ? data?.recent_inquiries : [];

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
      <div className="space-y-8">
        <h2 className="text-2xl font-semibold">Agent Performance Dashboard</h2>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading performance data...</p>}
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Total Views" value={String(data?.total_views ?? 0)} accent="+5%" />
          <StatCard label="Active Leads" value={String(data?.active_leads ?? 0)} accent="-2%" />
          <StatCard label="Conversion Rate" value={String(data?.conversion_rate ?? "0%")} accent="+1.3%" />
        </div>
        <Card className="p-6">
          <h3 className="text-sm font-semibold">Recent Inquiries</h3>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2">Buyer Name</th>
                <th className="py-2">Property Interest</th>
                <th className="py-2">Inquiry Date</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentInquiries.map((listing) => (
                <tr key={listing.id} className="border-t border-border/70">
                  <td className="py-3">{listing.owner_username ?? "Buyer"}</td>
                  <td className="py-3">{listing.title ?? "Listing"}</td>
                  <td className="py-3">{listing.created_at ?? "—"}</td>
                  <td className="py-3">{listing.status ?? "Active"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default AdminAgentPerformance;
