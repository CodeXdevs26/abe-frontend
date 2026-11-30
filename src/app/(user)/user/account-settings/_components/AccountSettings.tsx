"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ChangePasswordForm from "./ChangePasswordForm";
import BillingAddressForm from "./BillingAddressForm";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { PhoneInput } from "@/components/ui/phone-number-input";
import Image from "next/image";
import fallBackImag from "@/assets/image/user-profile/nonUser.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  useGetMeQuery,
  useUpdateProfileMutation,
} from "@/redux/apis/profileApi";
import handleMutation from "@/utils/handleMutation";
import Spinner from "@/components/animation/spinner";

// Define form input type
interface FormInputs {
  name: string;
  contact: string;
}

const AccountSettings = () => {
  const [fileName, setFileName] = useState<File | null>(null);
  const { data: profileData, isLoading: isProfileLoading } = useGetMeQuery("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isProfileLoading && profileData?.data?.image)
      setImageUrl(profileData?.data?.image);
  }, [isProfileLoading, profileData?.data?.image]);

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const profile = profileData?.data;
  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormInputs>();

  if (isProfileLoading) {
    return <Spinner className="py-32" size="100px" />;
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      setFileName(file);
    } else {
      setImageUrl(null);
      setFileName(null);
    }

    input.value = "";
  };

  const onSubmit = async (data: FormInputs) => {
    const formData = new FormData();
    if (fileName) formData.append("image", fileName!);
    formData.append("data", JSON.stringify(data));

    handleMutation(formData, updateProfile, "Profile updating...");
  };

  return (
    <div className="space-y-7">
      {/* user personal information */}

      <div className="dashboard-card">
        <h1 className="px-4 py-5 text-2xl md:px-7 font-medium">Account Settings</h1>
        <hr />
        {/* user information */}
        <div id="profile" className="px-4 py-5 md:px-7">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col-reverse gap-5 lg:flex-row">
              <div className="flex-1">
                {/* first name (handled by react hook form) */}
                <div className="mb-2 space-y-1">
                  <Label>Name</Label>
                  <Input
                    {...register("name", { required: "Name is required" })}
                    defaultValue={profile?.name}
                    placeholder={"Enter your name"}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* user email */}
                <div className="mb-2 space-y-1">
                  <Label> Email</Label>
                  <Input defaultValue={profile?.email} disabled />
                </div>

                {/* user phone number */}
                <div className="mb-2 space-y-1">
                  <Label>Phone Number</Label>
                  <Controller
                    // @ts-ignore
                    name="contact"
                    defaultValue={profile?.contact || ""}
                    control={control}
                    render={({ field }) => (
                      <PhoneInput
                        // @ts-ignore
                        value={field.value}
                        onChange={field.onChange}
                        international
                        defaultCountry="US"
                      />
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className={`mt-5 rounded-full bg-primary-color px-10 ${
                    isLoading && "cursor-not-allowed opacity-40"
                  }`}
                >
                  {isLoading ? "Saving..." : " Save Changes"}
                </Button>
              </div>

              {/* profile image */}
              <div className="flex flex-1 flex-col items-center justify-center gap-y-5">
                <div className="group relative">
                  <Avatar className="size-52">
                    <AvatarImage src={imageUrl!} />
                    <AvatarFallback className="text-5xl uppercase">
                      <Image
                        src={fallBackImag}
                        width={950}
                        height={700}
                        className="size-52"
                        alt="user image"
                      />
                    </AvatarFallback>
                  </Avatar>

                  {/* cancel button */}
                  {fileName && imageUrl && (
                    <button
                      type="button"
                      aria-label="Remove selected image"
                      className="absolute right-4 top-2 rounded-md bg-primary-pink duration-300 md:opacity-0 md:group-hover:opacity-100"
                      onClick={() => {
                        setFileName(null);
                        setImageUrl(profile?.image || null);
                      }}
                    >
                      <X color="red" />
                    </button>
                  )}
                </div>

                {/* upload image */}
                <input
                  type="file"
                  id="fileInput"
                  className="hidden"
                  onChange={handleFileChange}
                  accept="image/*"
                />
                {/* upload button */}
                <label
                  htmlFor="fileInput"
                  className="flex cursor-pointer flex-col items-center"
                >
                  <div className="rounded-full border-2 border-primary-color px-5 py-2 font-semibold text-primary-color">
                    Choose Image
                  </div>
                </label>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* _________ Billing Address ________*/}

      <BillingAddressForm />

      {/* ____________ change password form _____________________ */}
      <ChangePasswordForm />
    </div>
  );
};

export default AccountSettings;
