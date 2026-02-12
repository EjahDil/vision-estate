import AppShell from "../../components/layout/AppShell";
import Button from "../../components/ui/Button";
import EnableTwoFactorCard from "../../components/sections/security/EnableTwoFactorCard";
import { useEnableTwoFactor } from "../../hooks/useTwoFactor";

const SecurityVerifier = () => {
  const { trigger, data, isLoading, error } = useEnableTwoFactor();

  return (
    <AppShell>
      <section className="max-w-lg space-y-6">
        <h2 className="text-lg font-semibold">Security Settings</h2>

        {!data && (
          <Button onClick={trigger} disabled={isLoading}>
            {isLoading ? "Generating QR Code..." : "Enable Two-Factor Authentication"}
          </Button>
        )}

        {error && <p className="text-xs text-rose-500">{error}</p>}

        {data && (
          <EnableTwoFactorCard
            qrCodeBase64={data.qr_code_image_base64}
            qrCodeUrl={data.qr_code_url}
          />
        )}
      </section>
    </AppShell>
  );
};

export default SecurityVerifier;
