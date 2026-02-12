// import { useState } from "react";
// import DashboardShell from "../../components/layout/DashboardShell";
// import Card from "../../components/ui/Card";
// import Button from "../../components/ui/Button";
// import Input from "../../components/ui/Input";
// import Select from "../../components/ui/Select";
// import { agentSidebar } from "../../data/dashboardNav";
// import { agentNav } from "../../data/topNav";
// import { createListing } from "../../api/listings";
// import { useMutation } from "../../hooks/useApi";

// const NewListingMedia = () => {
//   const { mutate, isLoading } = useMutation(createListing);
//   const [form, setForm] = useState({
//     title: "",
//     location: "",
//     price_FCFA: "",
//     property_type: "Luxury",
//     status: "active"
//   });
//   const [message, setMessage] = useState<string | null>(null);

//   const handleCreate = async () => {
//     if (!form.title) {
//       setMessage("Listing title is required.");
//       return;
//     }
//     setMessage(null);
//     try {
//       const listing = await mutate({
//         title: form.title,
//         location: form.location || undefined,
//         price_FCFA: form.price_FCFA ? Number(form.price_FCFA) : undefined,
//         property_type: form.property_type,
//         status: form.status
//       });
//       if (listing.approval_status === "pending") {
//         setMessage(`Listing submitted for admin review: ${listing.id}`);
//       } else {
//         setMessage(`Listing created: ${listing.id}`);
//       }
//     } catch (err) {
//       setMessage(err instanceof Error ? err.message : "Unable to create listing.");
//     }
//   };

//   return (
//     <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
//       <div className="space-y-6">
//         <h2 className="text-2xl font-semibold">Upload Media & VR</h2>
//         <p className="text-sm text-muted">
//           Drag and drop high-resolution images and 3D/VR assets to showcase the property.
//         </p>
//         <Card className="p-6 space-y-4">
//           <h3 className="text-sm font-semibold">Listing Details</h3>
//           <Input
//             label="Title"
//             placeholder="Listing title"
//             value={form.title}
//             onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
//           />
//           <Input
//             label="Location"
//             placeholder="City, Country"
//             value={form.location}
//             onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
//           />
//           <Input
//             label="Price (FCFA)"
//             placeholder="5000000"
//             value={form.price_FCFA}
//             onChange={(event) => setForm((prev) => ({ ...prev, price_FCFA: event.target.value }))}
//           />
//           <Select
//             label="Property Type"
//             value={form.property_type}
//             onChange={(event) => setForm((prev) => ({ ...prev, property_type: event.target.value }))}
//           >
//             <option>Luxury</option>
//             <option>Apartment</option>
//             <option>Villa</option>
//             <option>Condo</option>
//           </Select>
//           <Button variant="secondary" onClick={handleCreate} disabled={isLoading}>
//             {isLoading ? "Creating..." : "Create Listing"}
//           </Button>
//           {message && <p className="text-xs text-muted">{message}</p>}
//         </Card>
//         <Card className="p-6">
//           <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
//             <p className="text-sm font-semibold">Drag and drop images here</p>
//             <p className="text-xs text-muted">Or browse files</p>
//             <Button variant="secondary">Upload Images</Button>
//           </div>
//           <div className="mt-6 grid gap-4 md:grid-cols-3">
//             {[1, 2, 3].map((idx) => (
//               <div
//                 key={idx}
//                 className="h-32 rounded-lg bg-cover bg-center"
//                 style={{
//                   backgroundImage:
//                     "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80)"
//                 }}
//               />
//             ))}
//           </div>
//         </Card>
//         <Card className="p-6">
//           <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
//             <p className="text-sm font-semibold">Drag and drop 3D/VR assets here</p>
//             <p className="text-xs text-muted">Or browse files</p>
//             <Button variant="secondary">Upload 3D/VR Assets</Button>
//           </div>
//         </Card>
//         <div className="flex gap-4">
//           <Button variant="secondary">Back</Button>
//           <Button>Continue</Button>
//         </div>
//       </div>
//     </DashboardShell>
//   );
// };

// export default NewListingMedia;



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
    status: "active",
    agreedToTerms: false,
    images: [] as File[],
  });
  const [uploadedImage, setUploadedImage] = useState<UploadedListingImage | null>(null);
  const [message, setMessage] = useState<string | null>(null);

   const handleCreate = async () => {
  if (!form.title) {
    setMessage("Listing title is required.");
    return;
  }

  if (!form.agreedToTerms) {
    setMessage("You must agree to the terms and conditions.");
    return;
  }

  if (form.images.length === 0) {
    setMessage("Please upload at least one image.");
    return;
  }

  setMessage(null);

  try {
    const data = new FormData();

    data.append("title", form.title);
    if (form.location) data.append("location", form.location);
    if (form.price_FCFA) data.append("price_FCFA", form.price_FCFA);
    data.append("property_type", form.property_type);
    data.append("status", form.status);

    form.images.forEach((file) => {
      data.append("images", file);
    });

    const listing = await createListingMutation(data);


    setMessage(`Listing created: ${listing.id}`);
  } catch (err) {
    setMessage(err instanceof Error ? err.message : "Unable to create listing.");
  }
};

const removeImage = (index: number) => {
  setForm((prev) => ({
    ...prev,
    images: prev.images.filter((_, i) => i !== index),
  }));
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
          Drag and drop high-resolution images to showcase the property.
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
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    images: event.target.files
                      ? Array.from(event.target.files)
                      : [],
                  }))
                }
              />
            </div>

          {form.images.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {form.images.map((file, idx) => (
            <div
              key={idx}
              className="relative h-32 rounded-lg bg-cover bg-center"
              style={{
                backgroundImage: `url(${URL.createObjectURL(file)})`,
              }}
            >
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-1 text-xs text-white hover:bg-black"
              >
                ✕
              </button>
            </div>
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
              disabled={isCreating}
            >
              
           {isCreating ? "Creating..." : "Create Listing"}

            </Button>
          </div>

      </div>
    </DashboardShell>
  );
};

export default NewListingMedia;
