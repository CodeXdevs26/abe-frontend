import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";

let countriesPromise: Promise<any[]> | null = null;

// The data file is large, so it is fetched once and shared between mounts.
const loadCountries = () => {
  if (!countriesPromise) {
    countriesPromise = fetch("/data/countries-states-cities.json")
      .then((res) => res.json())
      .catch(() => {
        countriesPromise = null;
        return [];
      });
  }
  return countriesPromise;
};

export default function CountryStateCitySelector({
  control,
  userAddress,
  register,
  setValue,
}: any) {
  const [allData, setAllData] = useState<any[]>([]);

  const [selectedCountry, setSelectedCountry] = useState<string>(
    userAddress?.country || ""
  );
  const [selectedState, setSelectedState] = useState<string>(
    userAddress?.state || ""
  );
  const [selectedCity, setSelectedCity] = useState<string>(
    userAddress?.city || ""
  );

  useEffect(() => {
    loadCountries().then(setAllData);
  }, []);

  const statesOfCountry: any[] =
    allData.find((country: any) => country.name === selectedCountry)?.states ||
    [];
  const citiesOfState: any[] =
    statesOfCountry.find((state: any) => state.name === selectedState)
      ?.cities || [];

  useEffect(() => {
    if (userAddress?.country) {
      setSelectedCountry(userAddress.country);
      setSelectedState(userAddress.state || "");
      setSelectedCity(userAddress.city || "");

      setValue("country", userAddress.country);
      setValue("state", userAddress.state || "");
      setValue("city", userAddress.city || "");
    }
  }, [userAddress?.country]);

  return (
    <div className="space-y-3">
      <div className="grid w-full grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Controller
            name="country"
            control={control}
            defaultValue={selectedCountry}
            render={({ field }) => (
              <Select
                onValueChange={(countryName) => {
                  field.onChange(countryName);
                  setSelectedCountry(countryName);
                  // the old state and city do not belong to the new country
                  setSelectedState("");
                  setSelectedCity("");
                  setValue("state", "");
                  setValue("city", "");
                }}
                value={selectedCountry}
              >
                <SelectTrigger className="bg-primary-light-gray py-5">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {allData.map((country: any) => (
                    <SelectItem key={country.name} value={country.name}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div>
          {selectedCountry ? (
            statesOfCountry.length ? (
              <Controller
                name="state"
                control={control}
                defaultValue={selectedState}
                render={({ field }) => (
                  <Select
                    onValueChange={(stateName) => {
                      field.onChange(stateName);
                      setSelectedState(stateName);
                      setSelectedCity("");
                      setValue("city", "");
                    }}
                    value={selectedState}
                  >
                    <SelectTrigger className="bg-primary-light-gray py-5">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {statesOfCountry.map((state: any) => (
                        <SelectItem key={state.name} value={state.name}>
                          {state.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            ) : (
              <Select>
                <SelectTrigger disabled className="bg-primary-light-gray py-5">
                  <SelectValue placeholder="No state found" />
                </SelectTrigger>
                <SelectContent></SelectContent>
              </Select>
            )
          ) : (
            <Select>
              <SelectTrigger disabled className="bg-primary-light-gray py-5">
                <SelectValue placeholder="Select a country first" />
              </SelectTrigger>
              <SelectContent></SelectContent>
            </Select>
          )}
        </div>

        <div>
          {selectedState ? (
            citiesOfState.length ? (
              <Controller
                name="city"
                control={control}
                defaultValue={selectedCity}
                render={({ field }) => (
                  <Select
                    onValueChange={(cityName) => {
                      field.onChange(cityName);
                      setSelectedCity(cityName);
                    }}
                    value={selectedCity}
                  >
                    <SelectTrigger className="bg-primary-light-gray py-5">
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {citiesOfState.map((city: any) => (
                        <SelectItem key={city.name} value={city.name}>
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            ) : (
              <Select>
                <SelectTrigger disabled className="bg-primary-light-gray py-5">
                  <SelectValue placeholder="No city found" />
                </SelectTrigger>
                <SelectContent></SelectContent>
              </Select>
            )
          ) : (
            <Select>
              <SelectTrigger disabled className="bg-primary-light-gray py-5">
                <SelectValue placeholder="Select a state first" />
              </SelectTrigger>
              <SelectContent></SelectContent>
            </Select>
          )}
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Input
            type="text"
            defaultValue={userAddress?.street_address}
            id="street_address"
            placeholder="Type Street Address"
            className="bg-primary-light-gray py-5 outline-none placeholder:text-sm focus:outline-none"
            {...register("street_address")}
          />
        </div>

        <div>
          <Input
            defaultValue={userAddress?.house_no}
            type="text"
            id="house_no"
            placeholder="Type House No"
            className="bg-primary-light-gray py-5 outline-none placeholder:text-sm focus:outline-none"
            {...register("house_no")}
          />
        </div>

        <div>
          <Input
            defaultValue={userAddress?.zip_code}
            type="text"
            inputMode="numeric"
            id="zip_code"
            placeholder="Type Zip Code"
            className="bg-primary-light-gray py-5 outline-none placeholder:text-sm focus:outline-none"
            {...register("zip_code")}
          />
        </div>
      </div>
    </div>
  );
}
