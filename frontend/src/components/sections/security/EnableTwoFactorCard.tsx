interface Props {
  qrCodeBase64: string;
  qrCodeUrl: string;
}

const EnableTwoFactorCard = ({ qrCodeBase64, qrCodeUrl }: Props) => {
  return (
    <div className="space-y-4 rounded-lg border border-border p-4">
      <p className="text-sm font-medium">
        Scan this QR code using Google Authenticator, Authy, or Microsoft Authenticator.
      </p>

      <img
        src={`data:image/png;base64,${qrCodeBase64}`}
        alt="2FA QR Code"
        className="mx-auto h-48 w-48"
      />

      <div className="text-xs text-muted">
        <p className="font-semibold">Manual setup URL:</p>
        <p className="break-all font-mono">{qrCodeUrl}</p>
      </div>

      <p className="text-xs text-muted">
        If you cannot scan the QR code, copy the URL above into your authenticator app.
      </p>
    </div>
  );
};

export default EnableTwoFactorCard;
