import Image from "next/image";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export type TVoucher = {
  _id: string;
  code: string;
  barcode_url?: string | null;
  status: "generated" | "used" | "expired";
  expires_at: string;
  used_at?: string | null;
  order?: {
    order_id?: string;
    total?: number;
    store?: { name?: string } | null;
  } | null;
};

const STATUS_STYLE: Record<TVoucher["status"], string> = {
  generated: "bg-green-100 text-green-700",
  used: "bg-gray-200 text-gray-600",
  expired: "bg-red-100 text-red-600",
};

const STATUS_LABEL: Record<TVoucher["status"], string> = {
  generated: "Active",
  used: "Used",
  expired: "Expired",
};

const CouponCard = ({ data }: { data: TVoucher }) => {
  const isPastExpiry =
    data.status === "generated" && new Date(data.expires_at) < new Date();
  const status: TVoucher["status"] = isPastExpiry ? "expired" : data.status;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 rounded-xl border bg-white p-5 shadow-sm sm:flex-row sm:justify-between",
        status !== "generated" && "opacity-70"
      )}
    >
      <div className="min-w-0 space-y-2 text-center sm:text-left">
        <span
          className={cn(
            "inline-block rounded-full px-3 py-1 text-sm font-medium",
            STATUS_STYLE[status]
          )}
        >
          {STATUS_LABEL[status]}
        </span>
        <h2 className="break-words text-xl font-bold text-primary-black md:text-2xl">
          {data.order?.store?.name || "Dine-in voucher"}
        </h2>
        <p className="text-primary-black/70">
          Code:{" "}
          <span className="break-all font-mono font-semibold text-primary-color">
            {data.code}
          </span>
        </p>
        {data.order?.order_id && (
          <p className="text-sm text-primary-black/70">
            Order {data.order.order_id}
            {typeof data.order.total === "number" &&
              ` - $${data.order.total.toFixed(2)}`}
          </p>
        )}
        <p className="text-sm text-primary-black/70">
          {status === "used" && data.used_at
            ? `Used on ${format(new Date(data.used_at), "d MMM yyyy, p")}`
            : `${status === "expired" ? "Expired" : "Valid until"} ${format(
                new Date(data.expires_at),
                "d MMM yyyy, p"
              )}`}
        </p>
      </div>
      {data.barcode_url && (
        <Image
          src={data.barcode_url}
          alt={`QR code for voucher ${data.code}`}
          width={160}
          height={160}
          unoptimized
          className="size-36 shrink-0 sm:size-40"
        />
      )}
    </div>
  );
};

export default CouponCard;
