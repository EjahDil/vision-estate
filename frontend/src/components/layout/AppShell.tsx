import TopNav from "./TopNav";
import Footer from "./Footer";

interface AppShellProps {
  children: React.ReactNode;
  showFooter?: boolean;
}

const AppShell = ({ children, showFooter = true }: AppShellProps) => (
  <div className="min-h-screen bg-bg text-ink">
    <TopNav />
    <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12">
      {children}
    </main>
    {showFooter && <Footer />}
  </div>
);

export default AppShell;
