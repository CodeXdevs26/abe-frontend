"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import MovementElement from "@/components/animation/MovementElement";
import { useSetForgottenPasswordMutation } from "@/redux/apis/authApi";
import handleMutation from "@/utils/handleMutation";
import { toast } from "sonner";

// Define form data types
interface FormData {
  newPassword: string;
  confirmPassword: string;
  email: string;
}

const SetNewPasswordFrom = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const router = useRouter();
  const email = useSearchParams().get("email");
  const [setPassword] = useSetForgottenPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormData>();

  const onSuccess = () => {
    router.push("/sign-in");
  };

  const onSubmit = async (data: FormData) => {
    if (!email) {
      toast.error("Email is missing. Please restart the password reset.");
      return;
    }
    handleMutation(
      { email, password: data.confirmPassword },
      setPassword,
      "Setting new password...",
      onSuccess
    );
  };

  return (
    <MovementElement duration={0.8} className="w-full max-w-[650px]">
      <Card className="w-full shadow-md hover:shadow-xl">
        <CardHeader>
          <CardTitle className="text-center md:text-4xl font-semibold text-2xl">
            Set New Password
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid w-full items-center gap-4">
              {/* Input password with eye icon to toggle visibility */}
              <div className="relative flex flex-col space-y-1.5">
                <Input
                  id="newPassword"
                  placeholder="New Password"
                  type={showPassword ? "text" : "password"}
                  {...register("newPassword", {
                    required: "New Password is required",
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
                />

                {/* Eye icon to toggle password visibility */}
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff color="#1A1A1A" />
                  ) : (
                    <Eye color="#1A1A1A" />
                  )}
                </button>
              </div>
              {errors.newPassword && (
                <p className="-mt-2 text-sm text-red-500">
                  {errors.newPassword.message}
                </p>
              )}

              {/* Input Confirm Password with eye icon to toggle visibility */}
              <div className="relative flex flex-col space-y-1.5">
                <Input
                  id="confirmPassword"
                  placeholder={"Confirm Password"}
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: "Confirm Password is required",
                    validate: (value) => {
                      if (value !== watch("newPassword")) {
                        return "Passwords do not match";
                      }
                    },
                  })}
                />

                {/* Eye icon to toggle password visibility */}
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={() => setConfirmShowPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff color="#1A1A1A" />
                  ) : (
                    <Eye color="#1A1A1A" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="-mt-2 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}

              {/* Login button */}
              <Button type="submit" className="rounded-full bg-primary-color">
                Submit
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </MovementElement>
  );
};

export default SetNewPasswordFrom;
