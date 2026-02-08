import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const ListingAnalytics = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted">Listings / 123 Oceanview Drive</p>
          <h2 className="text-2xl font-semibold">123 Oceanview Drive</h2>
          <p className="text-xs text-muted">Listed on Jan 15, 2024</p>
        </div>
        <button className="rounded-md border border-border px-4 py-2 text-xs font-semibold">Back to Management</button>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total Views" value="1,234" />
        <StatCard label="Average Time in VR" value="5m 30s" />
        <StatCard label="Inquiries Generated" value="25" />
        <StatCard label="Save Count" value="150" />
      </div>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Traffic Over Time</h3>
        <div className="mt-4 h-40 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300" />
      </Card>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Traffic Sources</h3>
        <table className="mt-4 w-full text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="py-2">Source</th>
              <th className="py-2">Views</th>
              <th className="py-2">Inquiries</th>
              <th className="py-2">Conversion Rate</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Organic Search", "500", "10", "2%"],
              ["Email Campaign", "300", "8", "2.7%"],
              ["Direct Traffic", "250", "5", "2%"]
            ].map((row) => (
              <tr key={row[0]} className="border-t border-border/70">
                {row.map((cell) => (
                  <td key={cell} className="py-3">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  </DashboardShell>
);

export default ListingAnalytics;
