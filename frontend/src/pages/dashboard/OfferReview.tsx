import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const OfferReview = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">123 Oak Street, Offer Review</h2>
        <div className="flex gap-3">
          <Button>Accept Offer</Button>
          <Button variant="secondary">Reject</Button>
          <Button variant="outline">Send Counter-Offer</Button>
        </div>
      </div>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Offer Financials</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-muted">
          <div>
            <p>Offer Price</p>
            <p className="text-ink font-semibold">$1,250,000</p>
          </div>
          <div>
            <p>Deposit</p>
            <p className="text-ink font-semibold">$50,000</p>
          </div>
          <div>
            <p>Down Payment</p>
            <p className="text-ink font-semibold">20%</p>
          </div>
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Buyer Profile</h3>
        <div className="mt-4 grid gap-4 text-sm text-muted">
          <div className="flex justify-between">
            <span>Buyer Name</span>
            <span className="text-ink">Sophia Carter</span>
          </div>
          <div className="flex justify-between">
            <span>Buyer Agent</span>
            <span className="text-ink">Ethan Bennett</span>
          </div>
          <div className="flex justify-between">
            <span>Verification Status</span>
            <span className="text-ink">Verified</span>
          </div>
        </div>
      </Card>
    </div>
  </DashboardShell>
);

export default OfferReview;
