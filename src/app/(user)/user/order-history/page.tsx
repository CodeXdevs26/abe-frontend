import React from "react";

import { Metadata } from "next";
import OrderHistory from "./_components/OrderHistrory";

export const metadata: Metadata = {
  title: "Order History",
  description:
    "View your Discount Me orders, track their status and review what you bought.",
};
const OrderHistoryPage = () => {
  return (
    <div>
      <OrderHistory></OrderHistory>
    </div>
  );
};

export default OrderHistoryPage;
