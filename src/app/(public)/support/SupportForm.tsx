"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSendMessageMutation } from "@/redux/apis/supportApi";
import handleMutation from "@/utils/handleMutation";
import useRequireAuth from "@/hooks/useRequireAuth";

type TFormInput = {
  firstName: string;
  lastName: string;
  email: string;
  description: string;
};

const SupportForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TFormInput>();
  const [sendMessage, { isLoading }] = useSendMessageMutation();
  const requireAuth = useRequireAuth();

  const onSuccess = () => reset();
  const onSubmit: SubmitHandler<TFormInput> = async (data) => {
    if (!requireAuth()) return;
    const messageData = {
      name: data.firstName + " " + data.lastName,
      email: data.email,
      message: data.description,
    };
    handleMutation(messageData, sendMessage, "Sending message...", onSuccess);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="lg:w-4/5 mx-auto">
      <div className="mt-6 w-full space-y-5">
        {/* input first name and last name */}
        <div className="flex flex-col items-center gap-x-8 gap-y-5 md:flex-row">
          <div className="w-full">
            <Input
              {...register("firstName", {
                required: "First name is required",
              })}
              id="firstName"
              placeholder="First name"
              className="rounded-full py-5 bg-primary-light-gray"
            />
            {errors.firstName && (
              <p className="text-sm text-red-500">{errors.firstName.message}</p>
            )}
          </div>
          <div className="w-full">
            <Input
              {...register("lastName", {
                required: "Last name is required",
              })}
              id="lastName"
              placeholder="Last name"
              className="rounded-full py-5 bg-primary-light-gray"
            />
            {errors.lastName && (
              <p className="text-sm text-red-500">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* input email */}
        <div className="w-full ">
          <Input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Please enter a valid email address",
              },
            })}
            id="email"
            type="email"
            placeholder="Your mail"
            className="rounded-full py-5 bg-primary-light-gray"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* input description */}
        <div className="w-full">
          <Textarea
            rows={5}
            {...register("description", {
              required: "Message is required",
            })}
            className="bg-primary-light-gray"
            placeholder="Type your message here"
          />
          {errors.description && (
            <p className="text-sm text-red-500">{errors.description.message}</p>
          )}
        </div>

        {/* submit button */}
        <Button
          className={`w-full rounded-full bg-primary-color`}
          disabled={isLoading}
          type="submit"
        >
          {isLoading ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
};

export default SupportForm;
