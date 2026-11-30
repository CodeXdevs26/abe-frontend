"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import useDebounced from "@/hooks/useDebounced";
import getCoordinates from "@/utils/getCoordinates";
import { ChevronDown, MapPin, MoveUpRight, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const buildUrl = (search: string, coords: string | null) => {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (coords) params.set("coords", coords);
  const query = params.toString();
  return `/all-restaurants${query ? `?${query}` : ""}`;
};

const HeroSearch = ({ className }: { className?: string }) => {
  const [isLocationSetOpen, setIsLocationSetOpen] = useState(false);
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const router = useRouter();
  const urlSearch = searchParams.get("search") || "";
  const coords = searchParams.get("coords");
  const [searchText, setSearchText] = useState(urlSearch);
  const debouncedValue = useDebounced(searchText, 500);
  const isRestaurantsPage = pathName === "/all-restaurants";

  useEffect(() => {
    setSearchText(urlSearch);
  }, [urlSearch]);

  // live search while browsing the restaurants list
  useEffect(() => {
    if (isRestaurantsPage && debouncedValue.trim() !== urlSearch) {
      router.replace(buildUrl(debouncedValue, coords));
    }
  }, [debouncedValue]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildUrl(searchText, coords));
  };

  const handleGetCoordinates = async () => {
    try {
      const coordinates = await getCoordinates();
      setIsLocationSetOpen(false);
      router.push(buildUrl(searchText, String(coordinates)));
    } catch {
      toast.error("Could not get your location. Please allow location access.");
    }
  };

  return (
    <div
      className={cn(
        "relative flex w-full rounded-full border-2 border-primary-black/80 p-1 lg:pr-3 xl:w-3/4",
        className
      )}
    >
      <Button
        type="button"
        onClick={() => setIsLocationSetOpen(!isLocationSetOpen)}
        className="shrink-0 rounded-l-full rounded-r-xl bg-primary-green px-3 py-6 hover:bg-primary-black/70 md:px-4 lg:text-lg"
      >
        <MapPin size={22} className="hidden md:block"></MapPin>
        <span className="hidden sm:inline">Location</span>
        <ChevronDown></ChevronDown>
      </Button>
      <form onSubmit={onSearch} className="flex min-w-0 flex-1 justify-between">
        <Input
          placeholder="Search by name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          aria-label="Search restaurants by name"
          className="min-w-0 border-none bg-transparent py-6 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
        ></Input>
        <Button
          type="submit"
          aria-label="Search"
          className="shrink-0 rounded-full bg-primary-green py-6 text-lg hover:bg-primary-black/70"
        >
          <Search></Search>
        </Button>
      </form>
      <Button
        type="button"
        onClick={handleGetCoordinates}
        className={cn(
          "invisible absolute left-5 top-14 z-10 bg-primary-green py-6 opacity-0 duration-300 ease-in hover:bg-primary-black/70",
          isLocationSetOpen && "visible opacity-100"
        )}
      >
        Set Nearby Location <MoveUpRight size={28} className="ml-0" />
      </Button>
    </div>
  );
};

export default HeroSearch;
