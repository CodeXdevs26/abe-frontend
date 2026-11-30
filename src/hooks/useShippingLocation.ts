import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "shippingLocation";

export type TShippingLocation = {
  address: string;
  latitude: number;
  longitude: number;
};

const empty: TShippingLocation = { address: "", latitude: 0, longitude: 0 };

const read = (): TShippingLocation => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      address: String(parsed?.address || ""),
      latitude: Number(parsed?.latitude) || 0,
      longitude: Number(parsed?.longitude) || 0,
    };
  } catch {
    return empty;
  }
};

// Delivery location shared by the cart and checkout pages (kept in localStorage).
const useShippingLocation = () => {
  const [location, setLocationState] = useState<TShippingLocation>(empty);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setLocationState(read());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(location));
    } catch {
      // storage unavailable, keep the in-memory value
    }
  }, [location, isReady]);

  const setLocation = useCallback((next: Partial<TShippingLocation>) => {
    setLocationState((prev) => ({ ...prev, ...next }));
  }, []);

  const hasCoordinates = location.latitude !== 0 || location.longitude !== 0;

  return { location, setLocation, hasCoordinates, isReady };
};

export default useShippingLocation;
