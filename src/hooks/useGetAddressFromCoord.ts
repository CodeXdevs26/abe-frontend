import { useCallback } from "react";
import { useLoadScript } from "@react-google-maps/api";
import { GOOGLE_MAPS_LOADER_OPTIONS } from "@/lib/googleMaps";

const addressCache = new Map<string, string>();

export default function useGetAddressFromCoord() {
  const { isLoaded } = useLoadScript(GOOGLE_MAPS_LOADER_OPTIONS);

  const getAddress = useCallback(
    async (lat: number, lng: number): Promise<string | null> => {
      if (!isLoaded) return null;

      const key = `${lat},${lng}`;
      const cached = addressCache.get(key);
      if (cached) return cached;

      const geocoder = new google.maps.Geocoder();
      return new Promise((resolve) => {
        geocoder.geocode({ location: { lat, lng } }, (results, status) => {
          if (status === "OK" && results?.[0]) {
            addressCache.set(key, results[0].formatted_address);
            resolve(results[0].formatted_address);
          } else {
            resolve(null);
          }
        });
      });
    },
    [isLoaded]
  );

  return { getAddress };
}
