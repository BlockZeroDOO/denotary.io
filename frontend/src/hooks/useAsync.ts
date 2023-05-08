import { useLayoutEffect, useState } from "react";

export const useAsync = <T>(execute: () => Promise<T>, deps?: any[]) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useLayoutEffect(() => {
    setData(null);
    setLoading(true);
    setError(null);

    Promise.resolve()
      .then(execute)
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, deps);

  return [data, loading, error] as [
    T | null,
    boolean,
    Error | null
  ];
};