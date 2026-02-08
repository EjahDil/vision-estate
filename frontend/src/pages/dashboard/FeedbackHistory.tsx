import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import { buyerSidebar } from "../../data/dashboardNav";
import { buyerNav } from "../../data/topNav";

const FeedbackHistory = () => (
  <DashboardShell sidebarItems={buyerSidebar} navItems={buyerNav} actionLabel="nav.signIn" actionHref="/login">
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Feedback History</h2>
      {[1, 2, 3].map((idx) => (
        <Card key={idx} className="p-6 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="text-xs text-primary">Shared with Agent</p>
            <h3 className="text-lg font-semibold">The Grand Estate</h3>
            <p className="text-sm text-muted">Viewed on July 15, 2024</p>
            <p className="mt-3 text-sm text-muted">
              The property was stunning, especially the outdoor spaces. Overall, it's a beautiful home.
            </p>
          </div>
          <div
            className="h-32 rounded-xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80)"
            }}
          />
        </Card>
      ))}
    </div>
  </DashboardShell>
);

export default FeedbackHistory;
