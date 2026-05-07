"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export function useFetch(fetchFn, { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);
  const hasRun = useRef(false);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn(...args);
      if (mountedRef.current) {
        setData(result);
      }
      return result;
    } catch (err) {
      if (mountedRef.current) {
        const message = err?.response?.data?.message || err?.message || "Failed to fetch data";
        setError(message);
      }
      throw err;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [fetchFn]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (immediate && !hasRun.current) {
      hasRun.current = true;
      execute().catch(() => {});
    }
  }, [immediate, execute]);

  const refetch = useCallback((...args) => {
    return execute(...args).catch(() => {});
  }, [execute]);

  return { data, loading, error, refetch };
}
