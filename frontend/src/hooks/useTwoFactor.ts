import { useState } from "react";
import { enableTwoFactor, EnableTwoFactorResponse } from "../api/auth";

export const useEnableTwoFactor = () => {
  const [data, setData] = useState<EnableTwoFactorResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trigger = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await enableTwoFactor();
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to enable 2FA");
    } finally {
      setIsLoading(false);
    }
  };

  return { trigger, data, isLoading, error };
};
