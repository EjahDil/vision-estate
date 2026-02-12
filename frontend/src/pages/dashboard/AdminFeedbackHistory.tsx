import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import { adminSidebar} from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { listMyFeedback } from "../../api/feedback";
import type { FeedbackResponse } from "../../api/types";
import { useApi } from "../../hooks/useApi";

const AdminFeedbackHistory = () => {
  const { data, isLoading, error } = useApi<FeedbackResponse[]>(() => listMyFeedback(), []);
  const feedbacks = data ?? [];

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav} actionLabel="nav.signIn" actionHref="/login">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Feedback History</h2>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading feedback...</p>}
        {feedbacks.map((feedback) => (
          <Card key={feedback.id} className="p-6 grid gap-6 md:grid-cols-[2fr_1fr]">
            <div>
              <p className="text-xs text-primary">Listing {feedback.listing_id}</p>
              <h3 className="text-lg font-semibold">Rating: {feedback.rating} / 5</h3>
              <p className="text-sm text-muted">Submitted on {feedback.submitted_at ?? "—"}</p>
              {feedback.comments && (
                <p className="mt-3 text-sm text-muted">{feedback.comments}</p>
              )}
            </div>
            <div className="h-32 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300" />
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
};

export default AdminFeedbackHistory;
