"use client";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import MovementElement from "@/components/animation/MovementElement";
import { useRouter } from "next/navigation";
import { useSignUpMutation } from "@/redux/apis/authApi";
import handleMutation from "@/utils/handleMutation";

// Define form data types
interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [signup] = useSignUpMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormData>();

  const email = watch("email");

  const router = useRouter();
  const onSignUpSuccess = () => {
    return router.push(
      `/verify-otp?email=${encodeURIComponent(email)}&verify_account=true`
    );
  };

  const onSubmit = async (data: FieldValues) => {
    delete data.confirmPassword;
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    handleMutation(formData, signup, "Signing up...", onSignUpSuccess);
  };

  return (
    <MovementElement duration={0.8} className="w-full max-w-[650px]">
      <Card className="w-full shadow-md hover:shadow-xl">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-semibold md:text-4xl">
            Create Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid w-full items-center gap-4">
              {/* Input name */}
              <div className="flex flex-col space-y-1.5">
                <Input
                  id="name"
                  placeholder="Name"
                  type="text"
                  {...register("name", {
                    required: "Name is required",
                  })}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              {/* Input email */}
              <div className="flex flex-col space-y-1.5">
                <Input
                  id="email"
                  placeholder="Email"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value:
                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Input password  */}
              <div>
                <div className="relative flex flex-col space-y-1.5">
                  <Input
                    id="password"
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                      required: "Password is required",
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
                      <Eye color="#1A1A1A" />
                    ) : (
                      <EyeOff color="#1A1A1A" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-500 mt-2">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Input Confirm Password  */}
              <div>
                <div className="relative flex flex-col space-y-1.5">
                  <Input
                    id="confirmPassword"
                    placeholder="Confirm Password"
                    type={showConfirmPassword ? "text" : "password"}
                    {...register("confirmPassword", {
                      required: "Confirm Password is required",
                      validate: (value) => {
                        if (value !== watch("password")) {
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
                      <Eye color="#1A1A1A" />
                    ) : (
                      <EyeOff color="#1A1A1A" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500 mt-2">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/*Accept all terms & Conditions section */}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  onClick={() => setIsAccepted(!isAccepted)}
                />
                <p className="truncate">
                  Accept all
                  <Link href="/terms-condition" className="text-blue-500">
                    {" "}
                    terms & conditions
                  </Link>
                </p>
              </div>

              {/* Login button */}
              <Button
                disabled={!isAccepted}
                type="submit"
                className="rounded-full bg-primary-color"
              >
                Create Account
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center flex-wrap gap-1">
          <p className="text-secondary-gray truncate">
            Already have an account
          </p>
          <Link href={"/sign-in"}>
            <span className="text-lg font-medium truncate"> Sign In</span>
          </Link>
        </CardFooter>
      </Card>
    </MovementElement>
  );
};

export default SignUpForm;
