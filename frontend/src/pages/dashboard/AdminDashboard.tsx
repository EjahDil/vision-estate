import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import LinkButton from "../../components/ui/LinkButton";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { getPlatformStats } from "../../api/admin";
import { listPendingListings } from "../../api/listings";
import { useApi } from "../../hooks/useApi";

const AdminDashboard = () => {
  const { data: stats, isLoading: isStatsLoading, error: statsError } = useApi(() => getPlatformStats(), []);
  const {
    data: pendingListings,
    isLoading: isPendingLoading,
    error: pendingError
  } = useApi(() => listPendingListings(), []);

  const toNumber = (value: unknown) => {
    const numberValue = Number(value);
    return Number.isFinite(numberValue) ? numberValue : 0;
  };

  const users = toNumber(stats?.users);
  const listings = toNumber(stats?.listings);
  const feedback = toNumber(stats?.feedback);
  const pendingCount = pendingListings?.length ?? 0;

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
          <LinkButton
            to="/admin/listing-approvals"
            label="Review Listings"
            variant="secondary"
            size="sm"
          />
        </div>

        {(statsError || pendingError) && (
          <p className="text-xs text-rose-500">{statsError ?? pendingError}</p>
        )}

        {(isStatsLoading || isPendingLoading) && (
          <p className="text-sm text-muted">Loading admin metrics...</p>
        )}

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-muted">Users</p>
            <p className="mt-2 text-2xl font-semibold">{users}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted">Listings</p>
            <p className="mt-2 text-2xl font-semibold">{listings}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted">Feedback</p>
            <p className="mt-2 text-2xl font-semibold">{feedback}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted">Pending Approvals</p>
            <p className="mt-2 text-2xl font-semibold">{pendingCount}</p>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
};

export default AdminDashboard;
