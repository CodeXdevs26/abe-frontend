"use client";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import MovementElement from "@/components/animation/MovementElement";
import { useSignInMutation } from "@/redux/apis/authApi";
import handleMutation from "@/utils/handleMutation";
import { TJwtPayload, TResponse } from "@/types";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks/hooks";
import { setUser } from "@/redux/slices/auth/authSlice";
import getUserByToken from "@/utils/getUserByToken";
import getSafeRedirectPath from "@/utils/getSafeRedirectPath";
import { setRefreshToken } from "@/utils/authCookies";
import { toast } from "sonner";

interface FormData {
  email: string;
  password: string;
}

const SignInForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [login, { isLoading }] = useSignInMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onLoginSuccess = (
    res: TResponse<{ accessToken: string; refreshToken: string }>
  ) => {
    const accessToken = res.data?.accessToken;
    if (!accessToken) return;
    const user = getUserByToken(accessToken) as TJwtPayload;

    if (user.role !== "user") {
      toast.error("Only user can login!");
      return;
    }

    dispatch(setUser({ token: accessToken, user }));
    if (res.data?.refreshToken) setRefreshToken(res.data.refreshToken);

    const redirect = new URLSearchParams(window.location.search).get(
      "redirect"
    );
    router.push(getSafeRedirectPath(redirect, "/user/profile"));
  };

  const onSubmit = async (data: FormData) => {
    handleMutation(data, login, "Logging in...", onLoginSuccess);
  };

  return (
    <MovementElement duration={0.8} className="w-full max-w-[650px]">
      <Card className="w-full shadow-md hover:shadow-xl">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-semibold md:text-4xl">
            Sign In
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Input
                  id="email"
                  placeholder="Email"
                  type="email"
                  autoComplete="email"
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

              <div>
                <div className="relative flex flex-col space-y-1.5">
                  <Input
                    id="password"
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="pr-11"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <Eye color="#424040" />
                    ) : (
                      <EyeOff color="#424040" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <Link href="/forget-password" className="text-secondary-gray">
                  Forgot Password
                </Link>
              </div>

              <Button
                disabled={isLoading}
                type="submit"
                className="rounded-full bg-primary-color hover:bg-primary-black/70"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex flex-wrap justify-center gap-1">
          <p className="text-secondary-gray">Don&apos;t have an account</p>
          <Link href={"/sign-up"}>
            <span className="text-lg font-medium">Register</span>
          </Link>
        </CardFooter>
      </Card>
    </MovementElement>
  );
};

export default SignInForm;
