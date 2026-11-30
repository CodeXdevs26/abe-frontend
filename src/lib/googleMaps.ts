import type { Libraries } from "@react-google-maps/api";

const LIBRARIES: Libraries = ["places"];

export const GOOGLE_MAPS_LOADER_OPTIONS = {
  id: "google-map-script",
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY as string,
  libraries: LIBRARIES,
};
