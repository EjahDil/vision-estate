import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { listListings } from "../../api/listings";
import { getListingAnalytics } from "../../api/analytics";
import { useApi } from "../../hooks/useApi";

const AdminListingAnalytics = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const listingIdParam = params.get("listingId");

  const { data: listings } = useApi(() => listListings({ limit: 1 }), []);
  const listingId = listingIdParam || (listings && listings.length > 0 ? listings[0].id : null);

  const { data: analytics, isLoading, error } = useApi(
    () => (listingId ? getListingAnalytics(listingId) : Promise.resolve(null)),
    [listingId]
  );

  const trafficSources = useMemo(() => {
    if (!analytics || !Array.isArray(analytics.traffic_sources)) {
      return [];
    }
    return analytics.traffic_sources as Array<Record<string, string | number>>;
  }, [analytics]);

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">Listings / {listingId ?? "—"}</p>
            <h2 className="text-2xl font-semibold">{listingId ?? "Listing Analytics"}</h2>
            <p className="text-xs text-muted">Insights from live engagement signals</p>
          </div>
          <button className="rounded-md border border-border px-4 py-2 text-xs font-semibold">Back to Management</button>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading analytics...</p>}
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Total Views" value={String(analytics?.total_views ?? 0)} />
          <StatCard label="Average Time in VR" value={String(analytics?.average_time_in_vr ?? "0m 0s")} />
          <StatCard label="Inquiries Generated" value={String(analytics?.inquiries_generated ?? 0)} />
          <StatCard label="Save Count" value={String(analytics?.save_count ?? 0)} />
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
              {trafficSources.map((row) => (
                <tr key={String(row.source)} className="border-t border-border/70">
                  <td className="py-3">{String(row.source)}</td>
                  <td className="py-3">{String(row.views)}</td>
                  <td className="py-3">{String(row.inquiries)}</td>
                  <td className="py-3">{String(row.conversion_rate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default AdminListingAnalytics;
