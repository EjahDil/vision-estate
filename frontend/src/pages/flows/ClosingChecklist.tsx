import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Progress from "../../components/ui/Progress";
import Button from "../../components/ui/Button";

const checklist = [
  { title: "Earnest Money Deposit", due: "Jul 15, 2024" },
  { title: "Home Inspection", due: "Jul 18, 2024" },
  { title: "Mortgage Approval", due: "Jul 22, 2024" },
  { title: "Title Search", due: "Jul 25, 2024" },
  { title: "Homeowners Insurance", due: "Jul 29, 2024" },
  { title: "Final Walkthrough", due: "Aug 1, 2024" },
  { title: "Signing", due: "Aug 5, 2024" }
];

const ClosingChecklist = () => (
  <AppShell>
    <section className="space-y-8">
      <SectionHeader title="Closing Checklist" subtitle="Under Contract" />
      <Progress value={35} />
      <div className="space-y-6">
        {checklist.map((item, index) => (
          <div key={item.title} className="flex flex-col justify-between gap-4 border-b border-border/60 pb-4 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold text-ink">{item.title}</p>
              <p className="text-xs text-muted">Due: {item.due}</p>
            </div>
            <Button variant={index % 2 === 0 ? "secondary" : "outline"} size="sm">
              {index % 2 === 0 ? "Upload Documents" : "Mark Complete"}
            </Button>
          </div>
        ))}
      </div>
    </section>
  </AppShell>
);

export default ClosingChecklist;
