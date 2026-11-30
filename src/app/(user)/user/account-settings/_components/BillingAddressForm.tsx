"use client";
import Spinner from "@/components/animation/spinner";
import { Button } from "@/components/ui/button";
import CountryStateCitySelector from "@/components/ui/country-state-city-selector";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useGetMyBillingAddressQuery,
  useUpdateBillingAddressMutation,
} from "@/redux/apis/profileApi";
import handleMutation from "@/utils/handleMutation";
import { SubmitHandler, useForm } from "react-hook-form";

interface FormInputs {
  name: string;
  company_name?: string;
  email?: string;
  phone?: string;
  street_address?: string;
  house_no?: string;
  zip_code?: string;
  country?: string;
  state?: string;
  city?: string;
}

const BillingAddressForm = () => {
  const { data, isLoading } = useGetMyBillingAddressQuery("");
  const existingBilling = data?.data;
  const [updateBillingAddress, { isLoading: isUpdating }] =
    useUpdateBillingAddressMutation();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<FormInputs>();

  if (isLoading) {
    return <Spinner className="py-32" size="100px" />;
  }

  const onSubmit: SubmitHandler<FormInputs> = async (formData) => {
    const { email, phone, ...rest } = formData;
    const body = {
      ...rest,
      ...(email ? { email } : {}),
      ...(phone ? { phone } : {}),
    };

    handleMutation(body, updateBillingAddress, "Billing address updating...");
  };

  return (
    <div className="dashboard-card" id="address">
      <h1 className="px-4 py-5 text-2xl font-medium md:px-7">
        Billing Address
      </h1>
      <hr />
      <div className="px-4 py-5 md:px-7">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid w-full items-center gap-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex flex-col space-y-1.5">
                <Label
                  htmlFor="name"
                  className="mb-1 block font-semibold text-primary-black"
                >
                  Full Name
                </Label>
                <Input
                  defaultValue={existingBilling?.name}
                  id="name"
                  placeholder="Full Name"
                  type="text"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label
                  htmlFor="company_name"
                  className="mb-1 block font-semibold text-primary-black"
                >
                  Company Name (Optional)
                </Label>
                <Input
                  defaultValue={existingBilling?.company_name ?? ""}
                  id="company_name"
                  placeholder="Company Name"
                  type="text"
                  {...register("company_name")}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex flex-col space-y-1.5">
                <Label
                  htmlFor="email"
                  className="mb-1 block font-semibold text-primary-black"
                >
                  Email
                </Label>
                <Input
                  defaultValue={existingBilling?.email}
                  id="email"
                  placeholder="Email"
                  type="email"
                  {...register("email", {
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label
                  htmlFor="phone"
                  className="mb-1 block font-semibold text-primary-black"
                >
                  Phone
                </Label>
                <Input
                  defaultValue={existingBilling?.phone}
                  id="phone"
                  placeholder="Phone"
                  type="tel"
                  {...register("phone")}
                />
              </div>
            </div>
            <div className="relative grid w-full items-center gap-1.5">
              <Label className="mb-1 block font-semibold text-primary-black">
                Address
              </Label>

              <CountryStateCitySelector
                control={control}
                userAddress={{
                  country: existingBilling?.country,
                  state: existingBilling?.state,
                  city: existingBilling?.city,
                  street_address: existingBilling?.street_address,
                  house_no: existingBilling?.house_no,
                  zip_code: existingBilling?.zip_code,
                }}
                register={register}
                setValue={setValue}
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={isUpdating}
            className={`mt-7 rounded-full bg-primary-color px-10 ${
              isUpdating ? "cursor-not-allowed opacity-40" : ""
            }`}
          >
            {isUpdating ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default BillingAddressForm;
