import { useEffect, useState } from "react";

export default function useFetch(load, id) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    load({ id, signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ load, id, attempt, data, status: "success" });
      },
      () => {
        if (!signal.aborted) setResult({ load, id, attempt, status: "error" });
      },
    );

    return () => controller.abort();
  }, [load, id, attempt]);

  const current = result?.load === load && result.id === id && result.attempt === attempt
    ? result
    : { status: "loading" };

  return { ...current, retry: () => setAttempt((previous) => previous + 1) };
}
