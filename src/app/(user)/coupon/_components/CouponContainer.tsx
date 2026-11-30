"use client";
import CouponCard, { TVoucher } from "./CouponCard";
import { useGetMyVouchersQuery } from "@/redux/apis/voucherApi";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const CouponContainer = () => {
  const { data, isLoading, isError } = useGetMyVouchersQuery(undefined);
  const vouchers: TVoucher[] | undefined = data?.data;

  return (
    <div className="mt-8 space-y-5 md:space-y-8 lg:mt-12">
      {isLoading ? (
        Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-44 w-full rounded-xl" />
        ))
      ) : isError ? (
        <p className="py-16 text-center text-lg text-gray-600">
          Could not load your vouchers. Please try again.
        </p>
      ) : !vouchers?.length ? (
        <div className="space-y-4 py-16 text-center text-lg text-gray-600">
          <p>
            You have no vouchers yet. A voucher is issued when you pay for a
            dine-in order.
          </p>
          <Link href="/all-restaurants">
            <Button className="bg-primary-color">Find a restaurant</Button>
          </Link>
        </div>
      ) : (
        vouchers.map((voucher) => (
          <CouponCard key={voucher._id} data={voucher} />
        ))
      )}
    </div>
  );
};

export default CouponContainer;
