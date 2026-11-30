"use client";
import { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import GoogleMapContainer from "./GoogleMapContainer";
import { TShippingLocation } from "@/hooks/useShippingLocation";

const ShippingLocationDialog = ({
  location,
  onChange,
  children,
}: {
  location: TShippingLocation;
  onChange: (location: Partial<TShippingLocation>) => void;
  children: ReactNode;
}) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="h-[80vh] w-[calc(100vw-1rem)] max-w-[1000px] grid-rows-[auto_auto_1fr] p-4 md:p-6">
        <DialogTitle>Shipping location</DialogTitle>
        <DialogDescription>
          Search an address, click the map or drag the pin to set where your
          order is delivered.
        </DialogDescription>
        <div className="min-h-0">
          <GoogleMapContainer
            address={location.address}
            latitude={location.latitude}
            longitude={location.longitude}
            onChange={onChange}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShippingLocationDialog;
