import Container from "@/components/ui/container";
import React from "react";
import SupportForm from "./SupportForm";

export const metadata = {
  title: "Support",
  description: "Contact the Discount Me support team.",
};

const SupportPage = () => {
  return (
    <Container className="page-padding">
      {/* page title */}
      <div className="space-y-1 text-center text-primary-black">
        <h1 className="text-3xl font-bold md:text-6xl">Contact</h1>
        <p className="text-lg md:text-xl">
          Have a question or a problem with an order? Send us a message and
          our team will get back to you.
        </p>
      </div>

      <div className="mt-10">
        <h1 className="text-center text-3xl font-bold text-primary-black md:text-5xl">
          Send a Message
        </h1>
      </div>

      <SupportForm></SupportForm>
    </Container>
  );
};

export default SupportPage;
