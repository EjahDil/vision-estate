import AppShell from "../../components/layout/AppShell";
import Button from "../../components/ui/Button";

const VerifyIdentity = () => (
  <AppShell>
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <img
          src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80"
          alt="Verification"
          className="h-64 w-full object-cover"
        />
      </div>
      <h2 className="text-2xl font-semibold">Verify Your Identity</h2>
      <div className="flex gap-3">
        {[...Array(6)].map((_, idx) => (
          <div key={idx} className="h-12 w-12 rounded-md border border-border bg-surface" />
        ))}
      </div>
      <p className="text-xs text-muted">Didn't receive a code? Resend Code</p>
      <Button className="w-full max-w-sm">Verify</Button>
    </section>
  </AppShell>
);

export default VerifyIdentity;
