import React from "react";
import SingleOrderDetails from "./_components/SingleOrderDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Details",
  description:
    "View your Discount Me orders, track their status and review what you bought.",
};

const SingleOrderDetailsPage = () => {
  return (
    <div>
      <SingleOrderDetails></SingleOrderDetails>
    </div>
  );
};

export default SingleOrderDetailsPage;
