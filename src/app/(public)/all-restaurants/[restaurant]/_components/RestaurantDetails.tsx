"use client";
import Image from "next/image";
import { AlignJustify } from "lucide-react";
import RestaurantImageSlider from "./RestaurantImageSlider";
import locationIcon from "@/assets/icons/single-restaurant/location-icon.png";
import { Rating } from "@/components/ui/rating";
import { TRestaurant } from "@/types";
import useGetAddressFromCoord from "@/hooks/useGetAddressFromCoord";
import { useEffect, useState } from "react";

const RestaurantDetails = ({ restaurant }: { restaurant: TRestaurant }) => {
  const [location, setLocation] = useState("NA");
  const [isExpanded, setIsExpanded] = useState(false);
  const { getAddress } = useGetAddressFromCoord();
  useEffect(() => {
    if (restaurant?.location && getAddress) {
      const getLocation = async () => {
        try {
          const address = await getAddress(
            restaurant.location.coordinates[1],
            restaurant.location.coordinates[0]
          );
          if (address) setLocation(address);
        } catch {
          // keep the placeholder when the address cannot be resolved
        }
      };

      getLocation();
    }
  }, [restaurant, getAddress]);
  const description = restaurant?.description || "";
  if (!restaurant) {
    return (
      <div className=" text-center text-lg text-gray-600 py-20">
        <p>No data found!</p>
      </div>
    );
  }
  return (
    <>
      <div className="space-y-3">
        <RestaurantImageSlider images={restaurant?.cover_images} />

        <h1 className="md:text-3xl text-xl font-medium ">
          <span className="text-primary-green">
            {restaurant?.name.split(" ")[0]}{" "}
          </span>
          {restaurant?.name.split(" ").slice(1).join(" ")}
        </h1>
        <div>
          <hr></hr>
        </div>
        {/* Restaurant details */}
        <div className="flex-between flex-col   gap-y-5 md:flex-row">
          <div className="flex-1 space-y-3">
            {/* location */}
            <div className="flex items-center gap-x-2">
              <Image src={locationIcon} alt="" className="shrink-0" />
              <span className="max-w-md break-words text-base font-medium text-primary-black/85">
                {location}
              </span>
            </div>
            <div className="flex items-center gap-x-2">
              <Rating rating={restaurant?.ratings} color="#FF7D29"></Rating>
              <span className=" font-semibold text-primary-black/85 text-xl ">
                ({restaurant?.ratings})
              </span>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex gap-x-2">
              <AlignJustify size={28} color="#00B047" />
              <p className="max-w-xl text-primary-black/80">
                {isExpanded ? description : description.slice(0, 150)}
                {description.length > 150 && !isExpanded && "... "}
                {description.length > 150 && (
                  <button
                    type="button"
                    className="cursor-pointer font-medium text-primary-black"
                    onClick={() => setIsExpanded(!isExpanded)}
                  >
                    {isExpanded ? "Show less" : "Read more"}
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RestaurantDetails;
