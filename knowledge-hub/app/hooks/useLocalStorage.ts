"use client";

import { useEffect, useRef, useState } from "react";

/**
 * SSR-safe localStorage hook.
 * - Returns initialValue on server, hydrates on client.
 * - Guards JSON parse errors.
 * - Batches writes and avoids unnecessary stringifies.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const isMounted = useRef(false);
  const [state, setState] = useState<T>(initialValue);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw =
        typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
      if (raw != null) {
        setState(JSON.parse(raw) as T);
      }
    } catch {
      // fall back to initialValue on corrupt data
      setState(initialValue);
    }
    isMounted.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Persist on change
  useEffect(() => {
    if (!isMounted.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // storage might be full or blocked — silently ignore for UX
    }
  }, [key, state]);

  return [state, setState] as const;
}
