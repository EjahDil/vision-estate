import { useState } from "react";
import type { ChangeEvent } from "react";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";
import { createListing, uploadListingImage, type UploadedListingImage } from "../../api/listings";
import { useMutation } from "../../hooks/useApi";
import { resolveListingImageUrl } from "../../utils/listing";

const NewListingMedia = () => {
  const { mutate: createListingMutation, isLoading: isCreating } = useMutation(createListing);
  const { mutate: uploadImageMutation, isLoading: isUploading } = useMutation(uploadListingImage);

  const [form, setForm] = useState({
    title: "",
    location: "",
    price_FCFA: "",
    property_type: "Luxury",
    status: "active"
  });
  const [uploadedImage, setUploadedImage] = useState<UploadedListingImage | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleImageSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const image = event.target.files?.[0];
    event.target.value = "";
    if (!image) {
      return;
    }

    setMessage(null);
    try {
      const uploaded = await uploadImageMutation(image);
      setUploadedImage(uploaded);
      setMessage("Image uploaded successfully.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to upload image.");
    }
  };

  const handleCreate = async () => {
    if (!form.title) {
      setMessage("Listing title is required.");
      return;
    }

    setMessage(null);
    try {
      const listing = await createListingMutation({
        title: form.title,
        location: form.location || undefined,
        price_FCFA: form.price_FCFA ? Number(form.price_FCFA) : undefined,
        property_type: form.property_type,
        status: form.status,
        image_url: uploadedImage?.filename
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
    <DashboardShell
      sidebarItems={agentSidebar}
      navItems={agentNav}
      actionLabel="actions.newListing"
      actionHref="/new-listing-media"
    >
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Upload Media & VR</h2>
        <p className="text-sm text-muted">
          Upload listing media. Image files are stored in <code>static/images</code>, and the file name is
          saved in the listing record.
        </p>

        <Card className="space-y-4 p-6">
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
        </Card>

        <Card className="p-6">
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
            <p className="text-sm font-semibold">Upload listing cover image</p>
            <p className="text-xs text-muted">JPG, PNG, or WEBP</p>
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleImageSelection}
              />
              <span className="inline-flex rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-ink">
                {isUploading ? "Uploading..." : "Select Image"}
              </span>
            </label>
          </div>

          {uploadedImage && (
            <div className="mt-6">
              <p className="mb-2 text-xs text-muted">Saved file: {uploadedImage.filename}</p>
              <div
                className="h-52 rounded-lg bg-cover bg-center"
                style={{
                  backgroundImage: `url(${resolveListingImageUrl(uploadedImage.url) ?? ""})`
                }}
              />
            </div>
          )}
        </Card>

        <div className="flex gap-4">
          <Button
            variant="secondary"
            onClick={handleCreate}
            disabled={isCreating || isUploading}
          >
            {isCreating ? "Creating..." : "Create Listing"}
          </Button>
        </div>

        {message && <p className="text-xs text-muted">{message}</p>}
      </div>
    </DashboardShell>
  );
};

export default NewListingMedia;
