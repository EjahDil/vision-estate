import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import LinkButton from "../../components/ui/LinkButton";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";

import { AdminUser, getPlatformStats, listAdminUsers } from "../../api/admin";
import { listPendingListings } from "../../api/listings";
import { useApi } from "../../hooks/useApi";


const AdminDashboard = () => {

  const {
    data: stats,
    isLoading: isStatsLoading,
    error: statsError,
  } = useApi(() => getPlatformStats(), []);

  const {
    data: pendingListings,
    isLoading: isPendingLoading,
    error: pendingError,
  } = useApi(() => listPendingListings(), []);

  const {
    data: users,
    isLoading: isUsersLoading,
    error: usersError,
  } = useApi<AdminUser[]>(() => listAdminUsers(), []);

  const toNumber = (value: unknown) => {
    const numberValue = Number(value);
    return Number.isFinite(numberValue) ? numberValue : 0;
  };

  const usersCount = toNumber(stats?.users);
  const listingsCount = toNumber(stats?.listings);
  const feedbackCount = toNumber(stats?.feedback);
  const pendingCount = pendingListings?.length ?? 0;

  const hasError = statsError || pendingError || usersError;
  const isLoading = isStatsLoading || isPendingLoading || isUsersLoading;


  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
          <LinkButton
            to="/admin/listing-approvals"
            label="Review Listings"
            variant="secondary"
            size="sm"
          />
        </div>

        {hasError && (
          <p className="text-xs text-rose-500">
            {statsError || pendingError || usersError}
          </p>
        )}


        {isLoading && (
          <p className="text-sm text-muted">Loading admin data...</p>
        )}
        
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs text-muted">Users</p>
            <p className="mt-2 text-2xl font-semibold">{usersCount}</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted">Listings</p>
            <p className="mt-2 text-2xl font-semibold">{listingsCount}</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted">Feedback</p>
            <p className="mt-2 text-2xl font-semibold">{feedbackCount}</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted">Pending Approvals</p>
            <p className="mt-2 text-2xl font-semibold">{pendingCount}</p>
          </Card>
        </div>

        {/* Users table */}
        <Card className="overflow-hidden">
          <div className="border-b border-border px-4 py-3">
            <h3 className="text-sm font-semibold">Platform Users</h3>
          </div>

          {isUsersLoading && (
            <p className="px-4 py-4 text-sm text-muted">Loading users...</p>
          )}

          {!isUsersLoading && users?.length === 0 && (
            <p className="px-4 py-4 text-sm text-muted">
              No users found.
            </p>
          )}

          {users && users.length > 0 && (
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-muted">
                <tr>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">2FA</th>
                  <th className="px-4 py-3">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-t border-border/70"
                  >
                    <td className="px-4 py-3 font-medium">
                      {user.username}
                    </td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3 capitalize">
                      {user.role}
                    </td>
                    <td className="px-4 py-3">
                      {user["2fa_enabled"] ? "Enabled" : "Disabled"}
                    </td>
                    <td className="px-4 py-3">
                      {user.created_at.slice(0, 10)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      </div>
    </DashboardShell>
  );
};

export default AdminDashboard;