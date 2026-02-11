import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Progress from "../../components/ui/Progress";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { createChecklist, getChecklist, updateClosingTask } from "../../api/closings";
import { useApi, useMutation } from "../../hooks/useApi";
import type { ClosingTask } from "../../api/types";

const defaultTasks = [
  { id: "earnest", title: "Earnest Money Deposit", due_date: "Jul 15, 2024" },
  { id: "inspection", title: "Home Inspection", due_date: "Jul 18, 2024" },
  { id: "mortgage", title: "Mortgage Approval", due_date: "Jul 22, 2024" },
  { id: "title", title: "Title Search", due_date: "Jul 25, 2024" },
  { id: "insurance", title: "Homeowners Insurance", due_date: "Jul 29, 2024" },
  { id: "walkthrough", title: "Final Walkthrough", due_date: "Aug 1, 2024" },
  { id: "signing", title: "Signing", due_date: "Aug 5, 2024" }
];

const ClosingChecklist = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const checklistId = params.get("checklistId");
  const [listingId, setListingId] = useState(params.get("listingId") ?? "");

  const { data: checklist, isLoading, error, reload } = useApi(
    () => (checklistId ? getChecklist(checklistId) : Promise.resolve(null)),
    [checklistId]
  );
  const { mutate: create, isLoading: isCreating } = useMutation(createChecklist);
  const { mutate: updateTask } = useMutation(
    (payload: { checklistId: string; taskId: string; status: string }) =>
      updateClosingTask(payload.checklistId, payload.taskId, payload.status)
  );
  const [message, setMessage] = useState<string | null>(null);

  const tasks = useMemo<Array<ClosingTask | { id: string; title: string; due_date: string; status?: string }>>(
    () => {
      if (checklist?.tasks && Array.isArray(checklist.tasks)) {
        return checklist.tasks;
      }
      return defaultTasks;
    },
    [checklist]
  );

  const handleCreate = async () => {
    if (!listingId) {
      setMessage("Listing ID is required to create a checklist.");
      return;
    }
    setMessage(null);
    try {
      await create({
        listing_id: listingId,
        tasks: defaultTasks.map((task) => ({
          id: task.id,
          title: task.title,
          due_date: task.due_date,
          status: "pending"
        }))
      });
      reload();
      setMessage("Checklist created.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to create checklist.");
    }
  };

  const handleUpdate = async (taskId: string, status: string) => {
    if (!checklist?.id) {
      setMessage("Create a checklist before updating tasks.");
      return;
    }
    setMessage(null);
    try {
      await updateTask({ checklistId: checklist.id, taskId, status });
      reload();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to update task.");
    }
  };

  return (
    <AppShell>
      <section className="space-y-8">
        <SectionHeader title="Closing Checklist" subtitle="Under Contract" />
        <Progress value={35} />
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading checklist...</p>}
        {!checklist && (
          <div className="space-y-3">
            <Input
              label="Listing ID"
              placeholder="Listing ID"
              value={listingId}
              onChange={(event) => setListingId(event.target.value)}
            />
            <Button variant="secondary" onClick={handleCreate} disabled={isCreating}>
              {isCreating ? "Creating..." : "Initialize Checklist"}
            </Button>
          </div>
        )}
        {message && <p className="text-xs text-muted">{message}</p>}
        <div className="space-y-6">
          {tasks.map((item, index) => (
            <div key={item.id ?? item.title} className="flex flex-col justify-between gap-4 border-b border-border/60 pb-4 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold text-ink">{item.title}</p>
              <p className="text-xs text-muted">Due: {item.due_date ?? "—"}</p>
              </div>
              <Button
                variant={index % 2 === 0 ? "secondary" : "outline"}
                size="sm"
                onClick={() => handleUpdate(item.id, index % 2 === 0 ? "uploaded" : "completed")}
              >
                {index % 2 === 0 ? "Upload Documents" : "Mark Complete"}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
};

export default ClosingChecklist;
