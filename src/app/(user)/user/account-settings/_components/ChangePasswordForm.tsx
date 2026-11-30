"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useChangePasswordMutation } from "@/redux/apis/authApi";
import handleMutation from "@/utils/handleMutation";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { logOut } from "@/redux/slices/auth/authSlice";

type ChangePasswordFormInputs = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const ChangePasswordForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ChangePasswordFormInputs>();
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const onSubmit: SubmitHandler<ChangePasswordFormInputs> = async (
    data: ChangePasswordFormInputs
  ) => {
    const bodyData = {
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    };

    handleMutation(
      bodyData,
      changePassword,
      "Password is being changed...",
      () => {
        dispatch(logOut());
        router.push("/sign-in");
      }
    );
  };

  return (
    <div className="dashboard-card">
      <h1 className="px-7 py-5 text-2xl font-medium"> Change Password</h1>
      <hr />
      <div className="px-7 py-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Current password */}
          <div className="flex-1">
            <div className="relative flex flex-col space-y-1.5">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                type={showOldPassword ? "text" : "password"}
                {...register("oldPassword", {
                  required: "Current password is required",
                })}
                id="currentPassword"
                placeholder="Current Password"
              />

              <button
                  type="button"
                  aria-label="Toggle password visibility"
                  className="absolute right-3 bottom-2.5"
                  onClick={() => setShowOldPassword(!showOldPassword)}
                >
                {showOldPassword ? (
                  <EyeOff color="#1A1A1A" />
                ) : (
                  <Eye color="#1A1A1A" />
                )}
              </button>
            </div>
            {errors.oldPassword && (
              <p className="mt-2 text-sm text-red-500">
                {errors.oldPassword.message}
              </p>
            )}
          </div>

          {/* new and confirm password */}
          <div className="flex flex-col gap-5 lg:flex-row">
            {/* new password */}
            <div className="flex-1">
              <div className="relative flex flex-col space-y-1.5">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  type={showNewPassword ? "text" : "password"}
                  {...register("newPassword", {
                    required: "New password is required",
                    minLength: {
                      value: 7,
                      message: "Password must be at least 7 characters long",
                    },
                    pattern: {
                      value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])/,
                      message:
                        "Password must contain an uppercase letter and a symbol",
                    },
                  })}
                  id="newPassword"
                  placeholder="New Password"
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  className="absolute right-3 bottom-2.5"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? (
                    <EyeOff color="#1A1A1A" />
                  ) : (
                    <Eye color="#1A1A1A" />
                  )}
                </button>
              </div>
              {errors.newPassword && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* confirm password */}
            <div className="flex-1">
              <div className="relative flex flex-col space-y-1.5">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: "Confirm password is required",
                    validate: (value) =>
                      value === watch("newPassword") ||
                      "Passwords do not match with New Password",
                  })}
                  id="confirmPassword"
                  placeholder="Confirm Password"
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  className="absolute right-3 bottom-2.5"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff color="#1A1A1A" />
                  ) : (
                    <Eye color="#1A1A1A" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          {/* submit button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="mt-7 rounded-full bg-primary-color px-10"
          >
            {isLoading ? "Changing..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordForm;
