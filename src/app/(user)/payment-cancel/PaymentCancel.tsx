import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const PaymentCancel = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div>
        <div className="w-full max-w-md bg-gradient-to-b from-red-50 to-red-100 p-6 md:p-10 rounded-md space-y-8 border border-stroke">
          <div>
            <div className="text-center text-2xl font-bold text-red-600 flex items-center justify-center">
              <XCircle className="mr-2" />
              Payment Cancelled
            </div>
          </div>
          <div>
            <p className="text-center text-gray-600 mb-6">
              Your payment has been cancelled. No charges have been made to your
              account, and the items are still in your cart.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link href="/cart" className="w-full">
              <Button className="w-full bg-red-600 hover:bg-red-700">
                Back to Cart
              </Button>
            </Link>
            <Link href="/" className="w-full">
              <Button className="w-full">Go to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;
