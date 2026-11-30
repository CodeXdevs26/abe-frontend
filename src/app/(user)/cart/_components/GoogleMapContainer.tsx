"use client";
import {
  GoogleMap,
  Marker,
  useLoadScript,
  StandaloneSearchBox,
} from "@react-google-maps/api";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Search, MapPinHouse } from "lucide-react";
import Spinner from "@/components/animation/spinner";
import { toast } from "sonner";
import { GOOGLE_MAPS_LOADER_OPTIONS } from "@/lib/googleMaps";
import { TShippingLocation } from "@/hooks/useShippingLocation";

interface GoogleMapContainerProps {
  latitude: number;
  longitude: number;
  address: string;
  onChange: (location: Partial<TShippingLocation>) => void;
  className?: string;
}

const GoogleMapContainer: React.FC<GoogleMapContainerProps> = ({
  latitude,
  longitude,
  address,
  onChange,
  className,
}) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
  const hasLocation = latitude !== 0 || longitude !== 0;

  const { isLoaded, loadError } = useLoadScript(GOOGLE_MAPS_LOADER_OPTIONS);

  const center = useMemo(
    () => ({ lat: latitude, lng: longitude }),
    [latitude, longitude]
  );

  useEffect(() => {
    if (map && hasLocation) {
      map.panTo({ lat: latitude, lng: longitude });
    }
  }, [latitude, longitude, map, hasLocation]);

  const setAddressFromCoord = (lat: number, lng: number) => {
    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === "OK" && results && results[0]) {
        onChange({ address: results[0].formatted_address });
      }
    });
  };

  const setPoint = (lat: number, lng: number) => {
    onChange({ latitude: lat, longitude: lng });
    setAddressFromCoord(lat, lng);
  };

  const handlePlacesChanged = () => {
    const place = searchBoxRef.current?.getPlaces()?.[0];
    const location = place?.geometry?.location;
    if (!place || !location) return;
    onChange({
      address: place.formatted_address || "",
      latitude: location.lat(),
      longitude: location.lng(),
    });
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => setPoint(position.coords.latitude, position.coords.longitude),
      () => toast.error("Could not get your location. Please allow access.")
    );
  };

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) setPoint(event.latLng.lat(), event.latLng.lng());
  };

  if (loadError || !GOOGLE_MAPS_LOADER_OPTIONS.googleMapsApiKey) {
    return (
      <p className="py-10 text-center text-gray-600">
        The map could not be loaded. Please try again later.
      </p>
    );
  }

  if (!isLoaded) {
    return <Spinner size="80px" className="py-6" />;
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col gap-2">
      <StandaloneSearchBox
        onLoad={(ref) => (searchBoxRef.current = ref)}
        onPlacesChanged={handlePlacesChanged}
      >
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search your address"
            value={address}
            className="w-full rounded-md border border-gray-400 bg-white py-2 pl-8 pr-3 text-black"
            onChange={(e) => onChange({ address: e.target.value })}
          />
          <Search
            size={18}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </StandaloneSearchBox>

      <div className="relative min-h-[240px] flex-1">
        <GoogleMap
          mapContainerClassName={cn(
            "h-full w-full rounded-lg border border-slate-200",
            className
          )}
          center={hasLocation ? center : { lat: 20, lng: 0 }}
          zoom={hasLocation ? 13 : 2}
          onLoad={(instance) => setMap(instance)}
          onClick={handleMapClick}
        >
          {hasLocation && (
            <Marker
              position={center}
              draggable
              onDragEnd={handleMapClick}
              animation={google.maps.Animation.DROP}
            />
          )}
        </GoogleMap>
        <button
          type="button"
          onClick={handleLocateMe}
          className="absolute right-2 top-2 z-10 flex size-10 items-center justify-center bg-white text-gray-600 shadow"
          title="Locate my location"
          aria-label="Locate my location"
        >
          <MapPinHouse size={23} />
        </button>
      </div>
    </div>
  );
};

export default GoogleMapContainer;
