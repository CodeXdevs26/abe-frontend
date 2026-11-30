"use client";
import Spinner from "@/components/animation/spinner";
import { ProgressBar } from "@/components/ui/steps-progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetSingleOrderQuery } from "@/redux/apis/orderApi";
import { TSingleOrder } from "@/types";
import { checkPaymentStatus } from "@/utils/check-status";
import { format } from "date-fns";
import { Dot } from "lucide-react";
import Image from "@/components/ui/safe-image";
import Link from "next/link";
import { useParams } from "next/navigation";

const stageIndex = (status: string) => {
  if (status === "received") return 0;
  if (status === "processing") return 1;
  if (status === "ongoing") return 2;
  if (status === "delivered") return 3;
  return 0;
};

const money = (value: number) => `$${Number(value || 0).toFixed(2)}`;

const joinAddress = (parts: (string | undefined | null)[]) =>
  parts.filter(Boolean).join(", ");

const SingleOrderDetails = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetSingleOrderQuery(id as string);
  const order = data?.data as TSingleOrder | undefined;

  const billing = order?.billing_address;
  const shipping = order?.shipping_address;
  const billingAddress = joinAddress([
    billing?.house_no,
    billing?.street_address,
    billing?.city,
    joinAddress([billing?.state, billing?.zip_code]).replace(", ", " "),
    billing?.country,
  ]);

  const isCanceled = order?.status === "canceled";

  const lineTotal = (item: TSingleOrder["items"][number]) => {
    const unit = Number(item.amount ?? item.product?.price ?? 0);
    const gross = unit * Number(item.quantity);
    return gross - gross * (Number(item.discount || 0) / 100);
  };

  return (
    <>
      {isLoading ? (
        <div className="h-[500px]">
          <Spinner />
        </div>
      ) : !order ? (
        <div className="flex h-[500px] items-center justify-center p-6">
          No data found!
        </div>
      ) : (
        <div className="dashboard-card py-6">
          <div className="mb-5 flex flex-col items-center justify-between gap-2 px-4 md:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-1">
              <h3 className="text-2xl font-medium">Order Details</h3>
              <Dot className="hidden md:block" />
              <p>{format(new Date(order.createdAt), "MMMM d, yyyy")}</p>
              <Dot className="hidden md:block" />
              <p>{order.items?.length} products</p>
            </div>
            <div>
              <Link href="/user/order-history">
                <p className="font-medium text-primary-color underline">
                  Back to List
                </p>
              </Link>
            </div>
          </div>
          <hr />
          <div className="flex flex-col justify-between gap-7 px-4 py-6 md:px-7 lg:flex-row">
            {/* order Address */}
            <div className="flex flex-1 flex-col rounded border md:flex-row">
              <div className="flex-1 border-b md:border-b-0 md:border-r">
                <h1 className="border-b px-5 py-5 text-primary-slate md:px-7">
                  Billing Address
                </h1>
                <div className="break-words px-5 py-5 md:px-7">
                  <h2>{billing?.name || "N/A"}</h2>
                  <p className="text-primary-slate">
                    {billingAddress || "N/A"}
                  </p>
                  <p className="mt-10 text-primary-slate">Email</p>
                  <p>{billing?.email || "N/A"}</p>
                  <p className="mt-3 text-primary-slate">Phone</p>
                  <p>{billing?.phone || "N/A"}</p>
                </div>
              </div>

              <div className="flex-1">
                <h1 className="border-b px-5 py-5 text-primary-slate md:px-7">
                  {order.fulfillment_type && order.fulfillment_type !== "delivery"
                    ? "Fulfillment"
                    : "Shipping Address"}
                </h1>
                <div className="break-words px-5 py-5 md:px-7">
                  {order.fulfillment_type &&
                  order.fulfillment_type !== "delivery" ? (
                    <p className="capitalize">
                      {order.fulfillment_type.replace("_", " ")}
                    </p>
                  ) : (
                    <>
                      <h2>{shipping?.name || "N/A"}</h2>
                      <p className="text-primary-slate">
                        {shipping?.address || "N/A"}
                      </p>
                      <p className="mt-10 text-primary-slate">Email</p>
                      <p>{shipping?.email || "N/A"}</p>
                      <p className="mt-3 text-primary-slate">Phone</p>
                      <p>{shipping?.phone || "N/A"}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
            {/* order payment related details */}
            <div className="rounded border lg:min-w-[260px]">
              <div className="border-b px-2 py-5">
                <h3 className="text-center text-primary-slate">Order ID</h3>
                <p className="break-all text-center">{order.order_id}</p>
              </div>

              <div className="border-b px-2 py-5">
                <h3 className="text-center text-primary-slate">
                  Payment Method
                </h3>
                <p className="text-center capitalize">
                  {order.payment_method === "stripe"
                    ? "Stripe"
                    : "Cash on Delivery"}
                </p>
              </div>

              <div className="border-b px-2 py-5">
                <h3 className="text-center text-primary-slate">
                  Payment Status
                </h3>
                <p className="text-center">
                  {checkPaymentStatus(order.payment_status)}
                </p>
              </div>

              <div className="space-y-2 px-6 py-5">
                {order.shipping_fee !== undefined && (
                  <div className="flex justify-between gap-x-2">
                    <h3>Shipping</h3>
                    <p>{money(order.shipping_fee)}</p>
                  </div>
                )}
                <div className="flex justify-between gap-x-2 py-1">
                  <h3 className="text-xl">Total </h3>
                  <p className="text-xl font-semibold text-primary-red">
                    {money(order.total)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* progressbar */}
          {isCanceled ? (
            <p className="mx-4 mt-10 rounded bg-red-50 py-3 text-center font-medium text-red-600">
              This order was cancelled.
            </p>
          ) : (
            <div className="mx-auto mt-10 px-8 pb-8 lg:w-3/4">
              <ProgressBar
                stages={[
                  "Order Received",
                  "Processing",
                  "On the way",
                  "Delivered",
                ]}
                percent={1}
                currentStage={stageIndex(order.status)}
              />
            </div>
          )}

          {/* product table */}
          <Table className="mt-10 w-full">
            <TableHeader>
              <TableRow className="bg-light-gray/30">
                <TableHead>Product</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Subtotal</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Total</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items?.map((item) => {
                const unit = Number(item.amount ?? item.product?.price ?? 0);
                return (
                  <TableRow key={item._id}>
                    <TableCell className="min-w-[160px] font-medium">
                      <div className="flex flex-col items-center gap-3 lg:flex-row">
                        {item.product?.images?.[0] && (
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name || "product"}
                            width={950}
                            height={700}
                            className="size-14 rounded object-cover md:size-28"
                          />
                        )}
                        <p className="max-w-sm text-primary-black/80 lg:text-lg">
                          {item.product?.name || "Unavailable product"}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{money(unit)}</TableCell>
                    <TableCell>x{item.quantity}</TableCell>
                    <TableCell>{money(unit * Number(item.quantity))}</TableCell>
                    <TableCell>{item.discount || 0}%</TableCell>
                    <TableCell className="font-semibold">
                      {money(lineTotal(item))}
                    </TableCell>
                    <TableCell>
                      {order.status === "delivered" && item.product?._id && (
                        <Link href={`/review?product_id=${item.product._id}`}>
                          <p className="whitespace-nowrap font-medium text-primary-color underline">
                            Feedback
                          </p>
                        </Link>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
};

export default SingleOrderDetails;
