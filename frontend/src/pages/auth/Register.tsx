import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { registerUser } from "../../services/auth";

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "buyer"
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const message = await registerUser(form);
      setSuccess(message);

      // Redirect to login page after successful registration
      navigate("/login");
      
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create account.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
      heading="Create your account"
      subtitle="Join Vision Estates to explore luxury properties and immersive experiences."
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
          placeholder="Choose a username"
          value={form.username}
          onChange={(event) => setForm((prev) => ({ ...prev, username: event.target.value }))}
          autoComplete="username"
          required
        />
        <Input
          label="Email"
          name="email"
          placeholder="Enter your email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          autoComplete="email"
          required
        />
        <Input
          label="Password"
          name="password"
          placeholder="Create a password"
          type="password"
          value={form.password}
          onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          autoComplete="new-password"
          required
        />

        <Input
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm your password"
          type="password"
          value={form.confirmPassword}
          onChange={(e) => setForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
          autoComplete="new-password"
          required
        />
        
        <div className="space-y-2">
          <span className="text-sm text-muted">Account type</span>
          <Card className="flex items-center justify-between gap-2 p-2">
            <button
              type="button"
              className={clsx(
                "flex-1 rounded-md py-2 text-sm font-semibold transition",
                form.role === "buyer" ? "bg-surface text-ink shadow-sm" : "text-muted"
              )}
              onClick={() => setForm((prev) => ({ ...prev, role: "buyer" }))}
              aria-pressed={form.role === "buyer"}
            >
              Buyer
            </button>
            <button
              type="button"
              className={clsx(
                "flex-1 rounded-md py-2 text-sm font-semibold transition",
                form.role === "agent" ? "bg-surface text-ink shadow-sm" : "text-muted"
              )}
              onClick={() => setForm((prev) => ({ ...prev, role: "agent" }))}
              aria-pressed={form.role === "agent"}
            >
              Agent
            </button>
          </Card>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {success && <p className="text-xs text-emerald-600">{success}</p>}
        <Button className="w-full" variant="primary" type="submit" disabled={isLoading}>
          {isLoading ? "Creating..." : "Create Account"}
        </Button>
        <p className="text-xs text-muted">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
