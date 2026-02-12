import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import {
  isTwoFactorRequired,
  loadSession,
  loginUser,
  normalizeSession,
  saveSession,
  setPending2faUsername
} from "../../services/auth";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const from = useMemo(() => {
    const state = location.state as { from?: { pathname?: string; search?: string } } | null;
    return state?.from;
  }, [location.state]);
  const redirectTo = useMemo(() => {
    if (!from?.pathname) {
      return "/";
    }
    return `${from.pathname}${from.search ?? ""}`;
  }, [from]);

  useEffect(() => {
    if (loadSession()?.accessToken) {
      navigate(redirectTo, { replace: true });
    }
  }, [navigate, redirectTo]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const response = await loginUser(form);
      if (isTwoFactorRequired(response)) {
        setPending2faUsername(response.username);
        navigate("/verify", { state: { from } });
        return;
      }
      saveSession(normalizeSession(response));
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80"
      heading="Welcome back"
      subtitle="Sign in to access immersive listings and your saved properties."
    >

      <div className="absolute top-6 left-6">
        <Button
          variant="secondary"
          onClick={() => navigate("/")}
          className="text-sm px-4 py-2"
        >
          ← Back to Home
        </Button>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Username"
          name="username"
          placeholder="Enter your username"
          value={form.username}
          onChange={(event) => setForm((prev) => ({ ...prev, username: event.target.value }))}
          autoComplete="username"
          required
        />
        <Input
          label="Password"
          name="password"
          placeholder="Enter your password"
          type="password"
          value={form.password}
          onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          autoComplete="current-password"
          required
        />
        {error && <p className="text-xs text-rose-500">{error}</p>}
        <div className="flex items-center justify-between text-xs text-muted">
          <Link to="/contact" className="font-semibold text-primary">
            Forgot Password?
          </Link>
          <Link to="/register" className="font-semibold text-primary">
            Create account
          </Link>
        </div>
        <Button className="w-full" type="submit" disabled={isLoading}>
          {isLoading ? "Signing In..." : "Sign In"}
        </Button>
        <p className="text-xs text-muted">About · Careers · Press · Terms · Privacy</p>
      </form>
    </AuthLayout>
  );
};

export default Login;
