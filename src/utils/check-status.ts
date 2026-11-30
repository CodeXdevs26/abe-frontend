const humanize = (value?: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : "N/A";

export const checkPaymentStatus = (status?: string) => {
  if (status === "pending") return "Pending";
  if (status === "paid") return "Paid";
  if (status === "unpaid") return "Unpaid";
  return humanize(status);
};

export const checkStatus = (status?: string) => {
  switch (status) {
    case "received":
      return "Order Received";
    case "processing":
      return "Processing";
    case "ongoing":
      return "On The Way";
    case "delivered":
      return "Delivered";
    case "canceled":
    case "cancelled":
      return "Cancelled";
    default:
      return humanize(status);
  }
};

export const statusColor = (status?: string) => {
  switch (status) {
    case "received":
      return "text-[#5B4373]";
    case "processing":
      return "text-yellow-700";
    case "ongoing":
      return "text-[#2E3559]";
    case "delivered":
      return "text-green-600";
    case "canceled":
    case "cancelled":
      return "text-red-600";
    default:
      return "";
  }
};

export const paymentStatusColor = (status?: string) => {
  switch (status) {
    case "paid":
      return "text-green-600";
    case "pending":
      return "text-yellow-700";
    case "unpaid":
      return "text-red-600";
    default:
      return "";
  }
};
