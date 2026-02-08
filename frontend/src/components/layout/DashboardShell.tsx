import TopNav from "./TopNav";
import Sidebar from "./Sidebar";

interface DashboardShellProps {
  children: React.ReactNode;
  sidebarItems: { label: string; href: string }[];
  navItems?: { label: string; href: string }[];
  actionLabel?: string;
  actionHref?: string;
}

const DashboardShell = ({ children, sidebarItems, navItems, actionLabel, actionHref }: DashboardShellProps) => (
  <div className="min-h-screen bg-bg text-ink">
    <TopNav items={navItems} actionLabel={actionLabel} actionHref={actionHref} />
    <div className="mx-auto flex max-w-6xl">
      <Sidebar items={sidebarItems} />
      <main className="flex-1 px-6 py-10">{children}</main>
    </div>
  </div>
);

export default DashboardShell;
