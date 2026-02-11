import { useCallback, useEffect, useState } from "react";

type AsyncState<T> = {
  data: T | null;
  error: string | null;
  isLoading: boolean;
};

const toErrorMessage = (err: unknown): string => {
  if (err instanceof Error) {
    return err.message;
  }
  if (typeof err === "string") {
    return err;
  }
  return "Request failed";
};

export const useApi = <T>(fetcher: () => Promise<T>, deps: unknown[] = []) => {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    isLoading: true
  });

  const run = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const data = await fetcher();
      setState({ data, error: null, isLoading: false });
    } catch (err) {
      setState({ data: null, error: toErrorMessage(err), isLoading: false });
    }
  }, deps);

  useEffect(() => {
    void run();
  }, [run]);

  return { ...state, reload: run };
};

export const useMutation = <T, P>(mutation: (payload: P) => Promise<T>) => {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    isLoading: false
  });

  const mutate = useCallback(
    async (payload: P) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      try {
        const data = await mutation(payload);
        setState({ data, error: null, isLoading: false });
        return data;
      } catch (err) {
        const message = toErrorMessage(err);
        setState({ data: null, error: message, isLoading: false });
        throw new Error(message);
      }
    },
    [mutation]
  );

  return { ...state, mutate };
};

