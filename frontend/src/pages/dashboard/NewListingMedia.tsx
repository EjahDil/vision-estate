import { useState } from "react";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";
import { createListing } from "../../api/listings";
import { useMutation } from "../../hooks/useApi";

const NewListingMedia = () => {
  const { mutate, isLoading } = useMutation(createListing);
  const [form, setForm] = useState({
    title: "",
    location: "",
    price_FCFA: "",
    property_type: "Luxury",
    status: "active"
  });
  const [message, setMessage] = useState<string | null>(null);

  const handleCreate = async () => {
    if (!form.title) {
      setMessage("Listing title is required.");
      return;
    }
    setMessage(null);
    try {
      const listing = await mutate({
        title: form.title,
        location: form.location || undefined,
        price_FCFA: form.price_FCFA ? Number(form.price_FCFA) : undefined,
        property_type: form.property_type,
        status: form.status
      });
      if (listing.approval_status === "pending") {
        setMessage(`Listing submitted for admin review: ${listing.id}`);
      } else {
        setMessage(`Listing created: ${listing.id}`);
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to create listing.");
    }
  };

  return (
    <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Upload Media & VR</h2>
        <p className="text-sm text-muted">
          Drag and drop high-resolution images and 3D/VR assets to showcase the property.
        </p>
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-semibold">Listing Details</h3>
          <Input
            label="Title"
            placeholder="Listing title"
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          />
          <Input
            label="Location"
            placeholder="City, Country"
            value={form.location}
            onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
          />
          <Input
            label="Price (FCFA)"
            placeholder="5000000"
            value={form.price_FCFA}
            onChange={(event) => setForm((prev) => ({ ...prev, price_FCFA: event.target.value }))}
          />
          <Select
            label="Property Type"
            value={form.property_type}
            onChange={(event) => setForm((prev) => ({ ...prev, property_type: event.target.value }))}
          >
            <option>Luxury</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Condo</option>
          </Select>
          <Button variant="secondary" onClick={handleCreate} disabled={isLoading}>
            {isLoading ? "Creating..." : "Create Listing"}
          </Button>
          {message && <p className="text-xs text-muted">{message}</p>}
        </Card>
        <Card className="p-6">
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
            <p className="text-sm font-semibold">Drag and drop images here</p>
            <p className="text-xs text-muted">Or browse files</p>
            <Button variant="secondary">Upload Images</Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-32 rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80)"
                }}
              />
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
            <p className="text-sm font-semibold">Drag and drop 3D/VR assets here</p>
            <p className="text-xs text-muted">Or browse files</p>
            <Button variant="secondary">Upload 3D/VR Assets</Button>
          </div>
        </Card>
        <div className="flex gap-4">
          <Button variant="secondary">Back</Button>
          <Button>Continue</Button>
        </div>
      </div>
    </DashboardShell>
  );
};

export default NewListingMedia;
