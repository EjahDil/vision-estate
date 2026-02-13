// import { useState } from "react";
// import AppShell from "../../components/layout/AppShell";
// import Card from "../../components/ui/Card";
// import Button from "../../components/ui/Button";
// import Input from "../../components/ui/Input";
// import Select from "../../components/ui/Select";
// import { submitPurchaseRequest } from "../../api/transactions";
// import { useMutation } from "../../hooks/useApi";

// const PurchaseVerification = () => {
//   const { mutate, isLoading } = useMutation(submitPurchaseRequest);
//   const [form, setForm] = useState({
//     listing_id: "",
//     payment_method: "card",
//     offer_price_FCFA: "",
//     message_to_agent: "",
//     identity_card: null as File | null
//   });
//   const [message, setMessage] = useState<string | null>(null);

//   const handleSubmit = async () => {
//     if (!form.listing_id || !form.identity_card) {
//       setMessage("Listing ID and identity card are required.");
//       return;
//     }
//     setMessage(null);
//     try {
//       await mutate({
//         listing_id: form.listing_id,
//         payment_method: form.payment_method,
//         identity_card: form.identity_card,
//         offer_price_FCFA: form.offer_price_FCFA ? Number(form.offer_price_FCFA) : undefined,
//         message_to_agent: form.message_to_agent || undefined
//       });
//       setMessage("Purchase request submitted.");
//     } catch (err) {
//       setMessage(err instanceof Error ? err.message : "Unable to submit purchase request.");
//     }
//   };

//   return (
//     <AppShell>
//       <section className="space-y-8">
//         <h2 className="text-2xl font-semibold">Purchase Verification & Signing</h2>
//         <Card className="p-6 space-y-4">
//           <h3 className="text-lg font-semibold">Required Documents</h3>
//           <Input
//             label="Listing ID"
//             placeholder="Listing ID"
//             value={form.listing_id}
//             onChange={(event) => setForm((prev) => ({ ...prev, listing_id: event.target.value }))}
//           />
//           <Input
//             label="Offer Price (FCFA)"
//             placeholder="Offer price"
//             value={form.offer_price_FCFA}
//             onChange={(event) => setForm((prev) => ({ ...prev, offer_price_FCFA: event.target.value }))}
//           />
//           <Select
//             label="Payment Method"
//             value={form.payment_method}
//             onChange={(event) => setForm((prev) => ({ ...prev, payment_method: event.target.value }))}
//           >
//             <option value="card">Credit Card</option>
//             <option value="cash">Cash on Arrival</option>
//             <option value="wire">Wire Transfer</option>
//           </Select>
//           <Input
//             label="Message to Agent"
//             placeholder="Optional message"
//             value={form.message_to_agent}
//             onChange={(event) => setForm((prev) => ({ ...prev, message_to_agent: event.target.value }))}
//           />
//           <div>
//             <label className="text-sm text-muted">Identity Card</label>
//             <input
//               type="file"
//               className="mt-2 block w-full text-sm"
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, identity_card: event.target.files?.[0] ?? null }))
//               }
//             />
//           </div>
//           <Button variant="secondary" size="sm" onClick={handleSubmit} disabled={isLoading}>
//             {isLoading ? "Uploading..." : "Submit Documents"}
//           </Button>
//           {message && <p className="text-xs text-muted">{message}</p>}
//         </Card>
//         <Card className="p-6">
//           <h3 className="text-lg font-semibold">Digital Signature</h3>
//           <Input label="Signature" placeholder="Type your full name" />
//           <div className="mt-6 flex flex-wrap gap-3">
//             <Button variant="outline">Save Draft</Button>
//             <Button variant="accent" onClick={handleSubmit} disabled={isLoading}>Continue to Review</Button>
//           </div>
//         </Card>
//       </section>
//     </AppShell>
//   );
// };

// export default PurchaseVerification;


import { useState } from "react";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import {
  submitPurchaseRequest,
  submitRentalRequest,
} from "../../api/transactions";
import { useMutation } from "../../hooks/useApi";
import SignatureCanvas from "react-signature-canvas";
import { useRef } from "react";

type RequestType = "purchase" | "rental";

const PurchaseVerification = () => {
  const purchaseMutation = useMutation(submitPurchaseRequest);
  const rentalMutation = useMutation(submitRentalRequest);
  const sigRef = useRef<SignatureCanvas | null>(null);

  const isLoading =
    purchaseMutation.isLoading || rentalMutation.isLoading;

  const [requestType, setRequestType] = useState<RequestType>("purchase");

  const [form, setForm] = useState({
    listing_id: "",
    payment_method: "card",
    offer_price_FCFA: "",
    rental_duration_months: "",
    message_to_agent: "",
    identity_card: null as File | null,
    agree_to_terms: false,
  });

  const [message, setMessage] = useState<string | null>(null);


  const isSignatureEmpty = () => sigRef.current?.isEmpty();

  const clearSignature = () => sigRef.current?.clear();

  const getSignatureFile = async (): Promise<File> => {
    const canvas = sigRef.current?.getTrimmedCanvas();
    if (!canvas) throw new Error("Signature missing");

    const blob: Blob = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b as Blob), "image/png")
    );

    return new File([blob], "digital_signature.png", {
      type: "image/png",
    });
  };


  const handleSubmit = async () => {
    if (!form.listing_id || !form.identity_card) {
      setMessage("Listing ID and identity card are required.");
      return;
    }

    if (!form.agree_to_terms) {
      setMessage("You must agree to the terms and conditions.");
      return;
    }

    if (isSignatureEmpty()) {
      setMessage("Digital signature is required.");
      return;
    }

    if (requestType === "rental" && !form.rental_duration_months) {
      setMessage("Rental duration is required for rental requests.");
      return;
    }

    setMessage(null);

    try {
    const digital_signature = await getSignatureFile();

      if (requestType === "purchase") {
        await purchaseMutation.mutate({
          listing_id: form.listing_id,
          payment_method: form.payment_method,
          identity_card: form.identity_card,
          digital_signature,
          offer_price_FCFA: form.offer_price_FCFA
            ? Number(form.offer_price_FCFA)
            : undefined,
          message_to_agent: form.message_to_agent || undefined,
        });
      } else {
        await rentalMutation.mutate({
          listing_id: form.listing_id,
          payment_method: form.payment_method,
          identity_card: form.identity_card,
          digital_signature,
          rental_duration_months: Number(form.rental_duration_months),
          offer_price_FCFA: form.offer_price_FCFA
            ? Number(form.offer_price_FCFA)
            : undefined,
          message_to_agent: form.message_to_agent || undefined,
        });
      }

      setMessage(
        requestType === "purchase"
          ? "Purchase request submitted successfully."
          : "Rental request submitted successfully."
      );
      setForm({
        listing_id: "",
        payment_method: "card",
        offer_price_FCFA: "",
        rental_duration_months: "",
        message_to_agent: "",
        identity_card: null,
        agree_to_terms: false,
      });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Submission failed.");
    }
  };

  return (
    <AppShell>
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">
          Purchase / Rental Verification & Signing
        </h2>

        {/* Request Type */}
        <Card className="p-4">
          <label className="text-sm font-semibold">Request Type</label>
          <div className="mt-2 flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={requestType === "purchase"}
                onChange={() => setRequestType("purchase")}
              />
              Purchase
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={requestType === "rental"}
                onChange={() => setRequestType("rental")}
              />
              Rent
            </label>
          </div>
        </Card>

        {/* Documents */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold">Required Information</h3>

          <Input
            label="Listing ID"
            placeholder="Listing ID"
            value={form.listing_id}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, listing_id: e.target.value }))
            }
          />

          <Input
            label="Offer Price (FCFA)"
            placeholder="Optional"
            value={form.offer_price_FCFA}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                offer_price_FCFA: e.target.value,
              }))
            }
          />

          {requestType === "rental" && (
            <Input
              label="Rental Duration (Months)"
              placeholder="e.g. 12"
              value={form.rental_duration_months}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  rental_duration_months: e.target.value,
                }))
              }
            />
          )}

          {/* <Select
            label="Payment Method"
            value={form.payment_method}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                payment_method: e.target.value,
              }))
            }
          >
            <option value="card">Card</option>
            <option value="cash">Cash</option>
            <option value="wire">Wire Transfer</option>
          </Select> */}

          <Input
            label="Message to Agent"
            placeholder="Optional message"
            value={form.message_to_agent}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                message_to_agent: e.target.value,
              }))
            }
          />

          <div>
            <label className="text-sm text-muted">Identity Card</label>
            <input
              type="file"
              className="mt-2 block w-full text-sm"
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  identity_card: e.target.files?.[0] ?? null,
                }))
              }
            />
          </div>


          <Card className="p-4 space-y-2">
            <label className="text-sm font-semibold">Digital Signature *</label>

            <div className="border rounded-md bg-white">
              <SignatureCanvas
                ref={sigRef}
                penColor="black"
                canvasProps={{
                  width: 500,
                  height: 180,
                  className: "rounded-md",
                }}
              />
            </div>

            <Button
              variant="ghost"
              size="sm"
              type="button"
              onClick={clearSignature}
            >
              Clear Signature
            </Button>
          </Card>

          {/* Terms */}
          <Card className="p-4 border border-border bg-muted/40">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={form.agree_to_terms}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    agree_to_terms: e.target.checked,
                  }))
                }
              />
              <p className="text-xs text-muted leading-relaxed">
                I confirm that I have read and agree to the{" "}
                <span className="font-semibold text-ink">
                  Vision Estate Terms and Conditions
                </span>{" "}
                regarding property transactions, legal verification, and identity
                validation.
              </p>
            </div>
          </Card>

          <Button
            variant="accent"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading
              ? "Submitting..."
              : requestType === "purchase"
              ? "Submit Purchase Request"
              : "Submit Rental Request"}
          </Button>

          {message && <p className="text-xs text-muted">{message}</p>}
        </Card>
      </section>
    </AppShell>
  );
};

export default PurchaseVerification;

