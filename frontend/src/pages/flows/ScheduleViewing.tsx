import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const ScheduleViewing = () => (
  <AppShell>
    <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div>
        <h2 className="text-2xl font-semibold">Schedule Viewing</h2>
        <div className="mt-6 flex gap-6 text-sm font-semibold text-muted">
          <span className="text-primary">Monthly</span>
          <span>Weekly</span>
          <span>Daily</span>
        </div>
        <Card className="mt-6 p-6">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>October 2024</span>
            <div className="flex gap-4 text-muted">
              <button>‹</button>
              <button>›</button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-muted">
            {"SMTWTFS".split("").map((d) => (
              <span key={d}>{d}</span>
            ))}
            {[...Array(31)].map((_, idx) => (
              <div
                key={idx}
                className={`h-9 rounded-full flex items-center justify-center ${
                  idx === 4 ? "bg-primary text-white" : "bg-surface"
                }`}
              >
                {idx + 1}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="space-y-6">
        <Button variant="secondary">Add Appointment</Button>
        <Card className="p-4">
          <h3 className="text-sm font-semibold">Upcoming Viewings</h3>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <div className="flex items-center justify-between">
              <span>123 Oak Street · Buyer: Amelia Harper</span>
              <span className="h-2 w-2 rounded-full bg-success" />
            </div>
            <div className="flex items-center justify-between">
              <span>456 Pine Avenue · Buyer: Ethan Carter</span>
              <span className="h-2 w-2 rounded-full bg-success" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  </AppShell>
);

export default ScheduleViewing;
