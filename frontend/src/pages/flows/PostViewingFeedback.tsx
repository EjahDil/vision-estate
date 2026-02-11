import { useState } from "react";
import { useLocation } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import Input from "../../components/ui/Input";
import { submitFeedback } from "../../api/feedback";
import { useMutation } from "../../hooks/useApi";

const PostViewingFeedback = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const listingIdParam = params.get("listingId") ?? "";
  const [form, setForm] = useState({
    listing_id: listingIdParam,
    rating: "5",
    comments: ""
  });
  const { mutate, isLoading, error } = useMutation(submitFeedback);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    setMessage(null);
    try {
      await mutate({ listing_id: form.listing_id, rating: Number(form.rating), comments: form.comments });
      setMessage("Feedback submitted successfully.");
      setForm((prev) => ({ ...prev, comments: "" }));
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to submit feedback.");
    }
  };

  return (
    <AppShell>
      <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Post-Viewing Feedback</h2>
          <p className="text-sm text-muted">Share your experience for the listing you viewed.</p>
          <Card className="p-6 space-y-4">
            <Input
              label="Listing ID"
              placeholder="Listing ID"
              value={form.listing_id}
              onChange={(event) => setForm((prev) => ({ ...prev, listing_id: event.target.value }))}
            />
            <Select
              label="Rating"
              value={form.rating}
              onChange={(event) => setForm((prev) => ({ ...prev, rating: event.target.value }))}
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </Select>
            <Textarea
              label="Comments"
              placeholder="Share your thoughts on the property"
              value={form.comments}
              onChange={(event) => setForm((prev) => ({ ...prev, comments: event.target.value }))}
            />
            <Button className="w-40" onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit Feedback"}
            </Button>
            {error && <p className="text-xs text-rose-500">{error}</p>}
            {message && <p className="text-xs text-muted">{message}</p>}
          </Card>
        </div>
        <Card className="overflow-hidden">
          <div
            className="h-64 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80)"
            }}
          />
        </Card>
      </section>
    </AppShell>
  );
};

export default PostViewingFeedback;
