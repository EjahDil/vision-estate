import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import {
  clearPending2faUsername,
  getPending2faUsername,
  saveSession,
  verifyTwoFactor
} from "../../services/auth";

const VerifyIdentity = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingUsername] = useState(() => getPending2faUsername());
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const redirectTo = useMemo(() => {
    const state = location.state as { from?: { pathname?: string; search?: string } } | null;
    const from = state?.from;
    if (!from?.pathname) {
      return "/";
    }
    return `${from.pathname}${from.search ?? ""}`;
  }, [location.state]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!pendingUsername) {
      setError("Please sign in again to verify your account.");
      return;
    }
    if (!code.trim()) {
      setError("Enter the verification code.");
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      const session = await verifyTwoFactor({ username: pendingUsername, totp_code: code.trim() });
      saveSession(session);
      clearPending2faUsername();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to verify code.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
        {pendingUsername ? (
          <p className="text-xs text-muted">Enter the 6-digit code for {pendingUsername}.</p>
        ) : (
          <p className="text-xs text-muted">Sign in to request a verification code.</p>
        )}
        <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={handleSubmit}>
          <Input
            label="Verification code"
            name="totp_code"
            placeholder="Enter 6-digit code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
          />
          {error && <p className="text-xs text-rose-500">{error}</p>}
          <Button className="w-full" type="submit" disabled={!pendingUsername || isLoading}>
            {isLoading ? "Verifying..." : "Verify"}
          </Button>
        </form>
        <p className="text-xs text-muted">
          Didn't receive a code?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Start over
          </Link>
        </p>
      </section>
    </AppShell>
  );
};

export default VerifyIdentity;
