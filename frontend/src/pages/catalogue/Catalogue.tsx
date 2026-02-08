import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import ListingCard from "../../components/sections/ListingCard";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { catalogueListings } from "../../data/listings";

const Catalogue = () => (
  <AppShell>
    <div className="flex flex-col gap-10 lg:flex-row">
      <aside className="w-full max-w-xs space-y-6">
        <SectionHeader title="Filters" />
        <div className="space-y-4">
          <Input label="Price Range" placeholder="$1M - $10M+" />
          <Input label="Rooms" placeholder="2+" />
          <Input label="Location" placeholder="City or neighborhood" />
        </div>
        <Button variant="secondary">Apply Filters</Button>
      </aside>

      <section className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <SectionHeader title="Catalogue" subtitle="Explore curated luxury listings" />
          <Button variant="accent">VR View</Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {catalogueListings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </section>
    </div>
  </AppShell>
);

export default Catalogue;
