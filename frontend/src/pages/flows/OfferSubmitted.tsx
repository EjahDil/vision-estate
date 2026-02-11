import { useLocation } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import LinkButton from "../../components/ui/LinkButton";

const OfferSubmitted = () => {
  const location = useLocation();
  const offer = (location.state as { offer?: Record<string, unknown> } | null)?.offer;

  return (
    <AppShell>
      <section className="space-y-10">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Offer Successfully Submitted</h2>
          <p className="mt-2 text-sm text-muted">
            You've successfully submitted an offer. Here's a summary of your offer.
          </p>
        </div>
        <Card className="p-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div>
            <p className="text-sm font-semibold">{String(offer?.listing_id ?? "Listing")}</p>
            <p className="text-xs text-muted">Offer Price: {String(offer?.offer_price ?? "—")} {String(offer?.currency ?? "")}</p>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm font-semibold">Next Steps</p>
                <ul className="mt-2 space-y-2 text-sm text-muted">
                  <li>Agent Review: your agent will review within 24 hours.</li>
                  <li>Notification: you'll receive a status update once reviewed.</li>
                </ul>
              </div>
            </div>
          </div>
          <div
            className="h-40 rounded-xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80)"
            }}
          />
        </Card>
        <div className="flex justify-center gap-4">
          <LinkButton to="/catalogue" label="Return to Catalogue" variant="secondary" />
          <LinkButton to="/offer-review" label="View Offer Status" />
        </div>
      </section>
    </AppShell>
  );
};

export default OfferSubmitted;
