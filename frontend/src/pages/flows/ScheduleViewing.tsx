import { useState } from "react";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { createAppointment, listAppointments } from "../../api/appointments";
import { useApi, useMutation } from "../../hooks/useApi";

const ScheduleViewing = () => {
  const { data, isLoading, error, reload } = useApi(() => listAppointments(), []);
  const { mutate, isLoading: isSubmitting } = useMutation(createAppointment);
  const [form, setForm] = useState({ listing_id: "", scheduled_for: "", notes: "" });
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!form.listing_id || !form.scheduled_for) {
      setActionMessage("Listing ID and date are required.");
      return;
    }
    setActionMessage(null);
    try {
      await mutate(form);
      setForm({ listing_id: "", scheduled_for: "", notes: "" });
      reload();
      setActionMessage("Appointment scheduled.");
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : "Unable to schedule viewing.");
    }
  };

  return (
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
          <Card className="mt-6 p-6 space-y-4">
            <Input
              label="Listing ID"
              placeholder="Listing ID"
              value={form.listing_id}
              onChange={(event) => setForm((prev) => ({ ...prev, listing_id: event.target.value }))}
            />
            <Input
              label="Scheduled Date"
              placeholder="YYYY-MM-DD"
              value={form.scheduled_for}
              onChange={(event) => setForm((prev) => ({ ...prev, scheduled_for: event.target.value }))}
            />
            <Input
              label="Notes"
              placeholder="Optional notes"
              value={form.notes}
              onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
            />
            <Button variant="secondary" onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Scheduling..." : "Add Appointment"}
            </Button>
            {actionMessage && <p className="text-xs text-muted">{actionMessage}</p>}
          </Card>
        </div>
        <div className="space-y-6">
          <Button variant="secondary" onClick={handleSubmit}>Add Appointment</Button>
          {error && <p className="text-xs text-rose-500">{error}</p>}
          {isLoading && <p className="text-sm text-muted">Loading appointments...</p>}
          <Card className="p-4">
            <h3 className="text-sm font-semibold">Upcoming Viewings</h3>
            <div className="mt-4 space-y-3 text-sm text-muted">
              {(data ?? []).map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between">
                  <span>{appointment.listing_id} · {appointment.scheduled_for}</span>
                  <span className="h-2 w-2 rounded-full bg-success" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </AppShell>
  );
};

export default ScheduleViewing;
