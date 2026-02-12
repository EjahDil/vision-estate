import { useState } from "react";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";
import { createListing, uploadListingImage, UploadedListingImage } from "../../api/listings";
import { useMutation } from "../../hooks/useApi";
import { useNavigate } from "react-router-dom";



const NewListingMedia = () => {
  const { mutate, isLoading } = useMutation(createListing);
  const [form, setForm] = useState({
    title: "",
    location: "",
    price_FCFA: "",
    property_type: "Luxury",
    status: "active",
    agreedToTerms: false
  });
  const [message, setMessage] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<UploadedListingImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleCreate = async () => {
    if (!form.title) {
      setMessage("Listing title is required.");
      return;
    }
    if (!form.agreedToTerms) {
      setMessage("You must agree to the terms and conditions.");
      return;
    }

    setMessage(null);

    try {
      const payload = {
        title: form.title,
        location: form.location || undefined,
        price_FCFA: form.price_FCFA ? Number(form.price_FCFA) : undefined,
        property_type: form.property_type,
        images: uploadedImages.map((img) => img.url),
        status: "pending", // important for admin approval workflow
      };

      const listing = await mutate(payload);

      setMessage(
        `Listing created successfully and awaiting admin approval. Listing ID: ${listing.id}`
      );

      // Optional: Redirect agent to dashboard after submission
      navigate("/agent/dashboard");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to create listing.");
    }
  };

// const removeImage = (index: number) => {
//   setForm((prev) => ({
//     ...prev,
//     images: prev.images.filter((_, i) => i !== index),
//   }));
// };


  return (
    <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Upload Media & VR</h2>
        <p className="text-sm text-muted">
          Drag and drop high-resolution images to showcase the property.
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


          {/* <Button variant="secondary" onClick={handleCreate} disabled={isLoading}>
            {isLoading ? "Creating..." : "Create Listing"}
          </Button>
          {message && <p className="text-xs text-muted">{message}</p>} */}
        </Card>
          <Card className="p-6 space-y-4">
            <label className="text-sm font-semibold text-ink">
              Property Images
            </label>

            {/* Upload Box */}
            <div className="relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10 text-center">
              <p className="text-sm font-semibold">Drag and drop images here</p>
              <p className="text-xs text-muted">Or browse files</p>

              <Button
                variant="secondary"
                type="button"
                onClick={() => document.getElementById("listing-images-input")?.click()}
              >
                Upload Images
              </Button>

                          <input
              id="listing-images-input"
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={async (event) => {
                const files = event.target.files;
                if (!files) return;

                setIsUploading(true);

                try {
                  const uploads = await Promise.all(
                    Array.from(files).map((file) => uploadListingImage(file))
                  );

                  setUploadedImages((prev) => [...prev, ...uploads]);
                } catch (err) {
                  console.error(err);
                  alert("Failed to upload one or more images");
                } finally {
                  setIsUploading(false);
                }
              }}
            />
            </div>

                {uploadedImages.length > 0 && (
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {uploadedImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="h-32 rounded-lg bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${img.url})`,
                    }}
                  />
                ))}
              </div>
            )}
              <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="agreeTerms"
              checked={form.agreedToTerms}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, agreedToTerms: e.target.checked }))
              }
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
            />
            <label htmlFor="agreeTerms" className="text-sm text-muted">
              I agree to the{" "}
              <a href="/terms" className="text-primary underline">
                terms and conditions
              </a>
            </label>
          </div>

          </Card>

        {/* <Card className="p-6">
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
            <p className="text-sm font-semibold">Drag and drop 3D/VR assets here</p>
            <p className="text-xs text-muted">Or browse files</p>
            <Button variant="secondary">Upload 3D/VR Assets</Button>
          </div>
        </Card> */}
          <div className="flex justify-end gap-4 pt-4">
            <Button variant="secondary" type="button">
              Back
            </Button>

            <Button
              variant="accent"
              onClick={handleCreate}
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Listing"}
            </Button>
          </div>

      </div>
    </DashboardShell>
  );
};

export default NewListingMedia;
