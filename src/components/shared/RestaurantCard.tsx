"use client";
import Image from "@/components/ui/safe-image";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { TRestaurant } from "@/types";
import star from "@/assets/icons/Star.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import useGetAddressFromCoord from "@/hooks/useGetAddressFromCoord";
import { MapPin } from "lucide-react";

const RestaurantCard = ({ data }: { data: TRestaurant }) => {
  const [location, setLocation] = useState("NA");
  const { getAddress } = useGetAddressFromCoord();
  useEffect(() => {
    if (data?.location && getAddress) {
      const getLocation = async () => {
        try {
          const address = await getAddress(
            data.location.coordinates[1],
            data.location.coordinates[0]
          );
          if (address) setLocation(address);
        } catch {
          // keep the placeholder when the address cannot be resolved
        }
      };

      getLocation();
    }
  }, [data, getAddress]);

  return (
    <Card className="w-full max-w-[450px] border-light-gray duration-100 ease-in hover:border-2 hover:shadow-2xl">
      <CardHeader className="px-4 py-3">
        <Image
          src={data?.cover_images?.[0] || "/restaurant_image.png"}
          fallbackSrc="/restaurant_image.png"
          alt={data?.name || "restaurant"}
          width={1200}
          height={1200}
          quality={100}
          className="w-full lg:h-[250px] h-[220px] rounded-[10px]"
        ></Image>
      </CardHeader>
      <CardContent className="px-4 py-3 space-y-2">
        <div className="flex-between">
          <h1 className="md:text-2xl text-lg text-primary-black/80 font-semibold">
            {data?.name}
          </h1>
          <div className="flex items-center gap-x-2">
            <Image src={star} alt="rating" className="size-6"></Image>
            <span className="text-primary-black/80 font-medium">
              ({data?.ratings})
            </span>
          </div>
        </div>
        <p className="flex gap-x-1 break-words">
          <MapPin size={20} color="#9A9CAA" className="shrink-0" /> {location}
        </p>
        <p className="text-sm">
          {data?.description?.slice(0, 60)}{" "}
          <Link
            href={`/all-restaurants/${data?._id}`}
            className="text-primary-black font-medium  cursor-pointer ml-1"
          >
            Read More...
          </Link>
        </p>
      </CardContent>
      <CardFooter className="px-4 py-3">
        <Link href={`/all-restaurants/${data?._id}`} className="w-full">
          <Button className="w-full bg-primary-green hover:bg-primary-green/80 group">
            <span className="group-hover:animate-ping">Visit</span>
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default RestaurantCard;
