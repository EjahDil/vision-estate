import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/layout/AppShell";
import LinkButton from "../components/ui/LinkButton";
import FeatureCard from "../components/sections/FeatureCard";
import ListingCard from "../components/sections/ListingCard";
import SectionHeader from "../components/sections/SectionHeader";
import { listListings } from "../api/listings";
import { useApi } from "../hooks/useApi";
import { mapListingToCard } from "../utils/listing";
import { loadSession } from "../services/auth";

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const session = loadSession();

  const isAuthenticated = Boolean(session?.accessToken);
  const isAdmin = session?.user?.role === "admin";

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const { data: listings, isLoading, error } = useApi(
    () => listListings({ limit: 3 }),
    []
  );

  const showcaseListings = (listings ?? []).map(mapListingToCard);

  const handleEnable2FA = () => {
    navigate("/e-2fa-verify");
    setTwoFactorEnabled(false);
  };

  return (
    <AppShell>
      {isAuthenticated && (
        <div className="absolute top-24 left-4 right-4 z-20 flex justify-between px-6">
          {!twoFactorEnabled && (
            <button
              onClick={handleEnable2FA}
              className="rounded-md border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:bg-card"
            >
              Enable 2FA
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
            >
              Admin Dashboard
            </button>
          )}
        </div>
      )}

      <section className="relative animate-fade-up overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
        <div
          className="h-[420px] w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/images/homeImage.png)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-start justify-center px-12 text-white">
          <h1 className="max-w-xl text-4xl font-semibold leading-tight md:text-5xl">
            {t("home.headline")}
          </h1>
          <p className="mt-4 max-w-lg text-sm text-white/80">
            {t("home.subtitle")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton
              to="/catalogue"
              label={t("actions.exploreCatalogue")}
              size="lg"
            />
          </div>
        </div>
      </section>

      <section
        className="space-y-6 animate-fade-up"
        style={{ animationDelay: "120ms" }}
      >
        <SectionHeader title={t("home.curated")} />
        {error && <p className="text-xs text-rose-500">{error}</p>}

        <div className="grid gap-6 md:grid-cols-3">
          {isLoading && (
            <p className="text-sm text-muted">Loading featured listings...</p>
          )}

          {!isLoading && !error && showcaseListings.length === 0 && (
            <p className="text-sm text-muted">
              No approved listings available yet. New listings appear after admin
              approval.
            </p>
          )}

          {showcaseListings.map((listing) => (
            <ListingCard key={listing.id ?? listing.title} {...listing} />
          ))}
        </div>
      </section>

      <section
        className="space-y-6 animate-fade-up"
        style={{ animationDelay: "200ms" }}
      >
        <SectionHeader title={t("home.experience")} />
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            title="Immersive 3D Tours"
            description="Explore properties in stunning virtual reality, experiencing every detail as if you were there."
          />
          <FeatureCard
            title="Verified High-End Listings"
            description="Every listing is vetted for quality, exclusivity, and accurate documentation."
          />
          <FeatureCard
            title="AI Agent Concierge"
            description="Our recommender engine curates listings and guides agents with intelligent insights."
          />
        </div>
      </section>
    </AppShell>
  );
};

export default Home;
