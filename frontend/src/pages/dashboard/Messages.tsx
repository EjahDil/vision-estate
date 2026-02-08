import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const Messages = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Card className="p-4">
        <h3 className="text-sm font-semibold">Active Inquiries</h3>
        <div className="mt-4 space-y-3 text-sm text-muted">
          {[
            "Ethan Harper · 123 Oak Street",
            "Sophia Bennett · 456 Maple Avenue",
            "Oliver Reed · 789 Pine Lane"
          ].map((item) => (
            <div key={item} className="rounded-md bg-surface px-3 py-2">
              {item}
            </div>
          ))}
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Ethan Harper</h3>
        <p className="text-xs text-muted">Interested in 123 Oak Street</p>
        <div className="mt-4 space-y-3 text-sm">
          <div className="max-w-md rounded-lg bg-surface px-4 py-3 text-muted">
            Hi, I'm interested in this property. Could you provide more details about the virtual tour?
          </div>
          <div className="ml-auto max-w-md rounded-lg bg-primary px-4 py-3 text-white">
            Hello Ethan, thanks for your interest! The virtual tour offers a 360-degree view of the property.
          </div>
        </div>
        <div className="mt-6 space-y-3">
          <textarea className="h-24 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm" placeholder="Type your message..." />
          <div className="flex gap-3">
            <Button variant="secondary">Confirm Viewing</Button>
            <Button variant="outline">Send Brochure</Button>
          </div>
        </div>
      </Card>
    </div>
  </DashboardShell>
);

export default Messages;
