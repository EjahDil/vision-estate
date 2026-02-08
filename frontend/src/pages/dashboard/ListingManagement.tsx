import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const ListingManagement = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Listings</h2>
        <Button variant="secondary">Create New Listing</Button>
      </div>
      <Card className="p-4">
        <input
          className="w-full rounded-md border border-border bg-surface px-4 py-2 text-sm"
          placeholder="Search listings"
        />
      </Card>
      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface">
            <tr className="text-muted">
              <th className="px-4 py-3">Property</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">VR Gallery</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {["Luxury Villa", "Penthouse", "Family Home"].map((name) => (
              <tr key={name} className="border-t border-border/70">
                <td className="px-4 py-4">{name}</td>
                <td className="px-4 py-4 text-primary">Active</td>
                <td className="px-4 py-4">$5,500,000</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-surface px-3 py-1 text-xs">3D Scene Ready</span>
                </td>
                <td className="px-4 py-4 text-primary">Edit · View · Stats · Delete</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  </DashboardShell>
);

export default ListingManagement;
