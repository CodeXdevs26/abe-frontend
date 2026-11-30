"use client";

import { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { CheckCircle, Loader, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { useHandlePaymentSuccessQuery } from "@/redux/apis/paymentApi";
import { baseApi } from "@/redux/apis/baseApi";
import { useAppDispatch } from "@/redux/hooks/hooks";

type TStatus = "verifying" | "success" | "failed";

function PaymentSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const sessionId = searchParams.get("session_id");
  const isCashOrder = searchParams.get("method") === "cash";
  const isValidVisit = !!sessionId || isCashOrder;

  const { data, isLoading, isError } = useHandlePaymentSuccessQuery(
    { session_id: sessionId },
    { skip: !sessionId }
  );

  const isPaid = data?.data?.paymentSession?.payment_status === "paid";

  let status: TStatus = "success";
  if (sessionId) {
    if (isLoading) status = "verifying";
    else if (isError || !isPaid) status = "failed";
  }

  useEffect(() => {
    if (!isValidVisit) router.replace("/");
  }, [isValidVisit, router]);

  useEffect(() => {
    if (status !== "success" || !isValidVisit) return;
    dispatch(baseApi.util.invalidateTags(["order", "cart"]));
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, [status, isValidVisit, dispatch]);

  if (!isValidVisit) return null;

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 rounded-md border border-stroke bg-gradient-to-b from-green-50 to-green-100 p-6 md:p-10">
        {status === "verifying" && (
          <>
            <div className="flex items-center justify-center text-2xl font-bold text-green-600">
              <Loader className="mr-2 animate-spin" />
              Verifying payment...
            </div>
            <p className="text-center text-gray-600">
              Please wait while we confirm your payment.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="flex items-center justify-center text-center text-2xl font-bold text-green-600">
              <CheckCircle className="mr-2 shrink-0" />
              {isCashOrder ? "Order placed successfully!" : "Payment Successful!"}
            </div>
            <p className="mb-6 text-center text-gray-600">
              {isCashOrder
                ? "Thank you for your purchase. Your order has been placed successfully."
                : "Thank you for your purchase. Your payment has been processed successfully."}
            </p>
            <div className="flex">
              <Link href="/user/order-history" className="mx-auto">
                <Button className="w-full">Order History</Button>
              </Link>
            </div>
          </>
        )}

        {status === "failed" && (
          <>
            <div className="flex items-center justify-center text-center text-2xl font-bold text-red-600">
              <XCircle className="mr-2 shrink-0" />
              Payment not confirmed
            </div>
            <p className="mb-6 text-center text-gray-600">
              We could not confirm your payment. If you were charged, your order
              will be updated shortly. You can check its status in your order
              history.
            </p>
            <div className="flex gap-x-4">
              <Link href="/user/order-history" className="w-full">
                <Button className="w-full">Order History</Button>
              </Link>
              <Link href="/cart" className="w-full">
                <Button variant="outline" className="w-full">
                  Back to cart
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentSuccess;
