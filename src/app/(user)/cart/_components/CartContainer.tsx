"use client";
import MovementElement from "@/components/animation/MovementElement";
import CartPageSkeleton from "@/components/skeleton/CartPageSkeleton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useDecreaseCartQuantityMutation,
  useDeleteCartMutation,
  useGetCartsQuery,
  useIncreaseCartQuantityMutation,
} from "@/redux/apis/cartApi";
import { TCart } from "@/types";
import handleMutation from "@/utils/handleMutation";
import { ArrowLeft, X } from "lucide-react";
import Image from "@/components/ui/safe-image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import ShippingLocationDialog from "./ShippingLocationDialog";
import useShippingLocation from "@/hooks/useShippingLocation";

const money = (value: number) => `$${Number(value || 0).toFixed(2)}`;

const CartContainer = () => {
  const router = useRouter();
  const [increaseQuantity] = useIncreaseCartQuantityMutation();
  const [decreaseQuantity] = useDecreaseCartQuantityMutation();
  const [deleteCart] = useDeleteCartMutation();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isClearing, setIsClearing] = useState(false);

  const { location, setLocation, hasCoordinates, isReady } =
    useShippingLocation();

  const { data, isLoading, isError } = useGetCartsQuery(
    hasCoordinates ? `userCoords=${location.longitude},${location.latitude}` : "",
    { skip: !isReady }
  );
  const carts: TCart[] | undefined = data?.data?.result;

  const changeQuantity = async (id: string, change: 1 | -1) => {
    setBusyId(id);
    await handleMutation(
      id,
      change === 1 ? increaseQuantity : decreaseQuantity,
      change === 1 ? "Quantity increasing..." : "Quantity decreasing..."
    );
    setBusyId(null);
  };

  const handleDeleteCart = async (id: string) => {
    setBusyId(id);
    await handleMutation(id, deleteCart, "Removing item...");
    setBusyId(null);
  };

  const handleClearCart = async () => {
    if (!carts?.length) return;
    setIsClearing(true);
    try {
      await Promise.all(carts.map((cart) => deleteCart(cart._id).unwrap()));
      toast.success("Cart cleared");
    } catch {
      toast.error("Could not clear the cart");
    } finally {
      setIsClearing(false);
    }
  };

  const subTotal = (carts || []).reduce(
    (acc, cart) => acc + Number(cart?.subtotal || 0),
    0
  );
  const shippingFee = hasCoordinates
    ? Number(data?.data?.totalShippingFee || 0)
    : 0;

  if (isLoading || !isReady) return <CartPageSkeleton />;

  if (isError || !carts) {
    return (
      <div className="py-20 text-center text-lg text-gray-600">
        <p>Could not load your cart. Please try again.</p>
      </div>
    );
  }

  if (carts.length === 0) {
    return (
      <div className="space-y-4 py-20 text-center text-lg text-gray-600">
        <p>Your cart is empty.</p>
        <Link href="/menu-items">
          <Button className="bg-primary-color">Browse items</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <MovementElement duration={0.3}>
        <div className="mt-8 grid grid-cols-1 items-start gap-y-5 xl:grid-cols-3 xl:gap-x-7">
          <div className="rounded-md border py-5 shadow-md xl:col-span-2">
            <Table className="lg:text-lg">
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Subtotal</TableHead>
                  <TableHead className="text-right">
                    <span className="sr-only">Remove</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {carts.map((cart) => (
                  <TableRow key={cart._id}>
                    <TableCell className="min-w-[140px] font-medium">
                      <div className="flex flex-col items-center gap-3 text-sm lg:flex-row lg:text-lg">
                        {cart?.product?.images?.[0] && (
                          <Image
                            src={cart.product.images[0]}
                            alt={cart.product.name || "product"}
                            width={950}
                            height={700}
                            className="size-16 object-cover md:size-28"
                          />
                        )}
                        <p className="max-w-[160px] truncate">
                          {cart?.product?.name}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{money(cart?.product?.price)}</TableCell>
                    <TableCell>
                      <div className="flex max-w-fit items-center gap-x-3 rounded-full border-2">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => changeQuantity(cart._id, -1)}
                          disabled={busyId === cart._id || isClearing}
                          className="flex size-10 items-center justify-center rounded-full bg-primary-gray shadow-md duration-300 ease-in hover:bg-primary-color hover:text-primary-white hover:shadow-2xl disabled:opacity-50"
                        >
                          -
                        </button>
                        <p>{cart.quantity}</p>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => changeQuantity(cart._id, 1)}
                          disabled={busyId === cart._id || isClearing}
                          className="flex size-10 items-center justify-center rounded-full bg-primary-gray shadow-md duration-300 ease-in hover:bg-primary-color hover:text-primary-white hover:shadow-2xl disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>
                    </TableCell>
                    <TableCell>{money(cart.subtotal)}</TableCell>
                    <TableCell className="text-right">
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => handleDeleteCart(cart._id)}
                        disabled={busyId === cart._id || isClearing}
                        className="group ml-auto flex size-8 items-center justify-center rounded-full border duration-300 hover:bg-gray-300 disabled:opacity-50"
                      >
                        <X
                          size={20}
                          className="duration-300 group-hover:text-red-700"
                        />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <hr />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 px-4 md:justify-between">
              <Link href="/menu-items">
                <Button className="group overflow-hidden bg-primary-gray text-primary-black duration-300 ease-in hover:bg-gray-500 hover:text-primary-white">
                  <ArrowLeft className="duration-500 ease-in group-hover:-translate-x-10"></ArrowLeft>
                  Return to shop
                </Button>
              </Link>
              <Button
                onClick={handleClearCart}
                disabled={isClearing}
                className="bg-primary-gray text-primary-black duration-300 hover:bg-gray-500 hover:text-primary-white"
              >
                {isClearing ? "Clearing..." : "Clear Cart"}
              </Button>
            </div>
          </div>

          {/* cart statistics */}
          <Card className="shadow-md duration-300 hover:border hover:border-primary-color/50">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <CardTitle className="text-xl font-semibold">
                  Cart Total
                </CardTitle>
                <ShippingLocationDialog
                  location={location}
                  onChange={setLocation}
                >
                  <Button>Shipping location</Button>
                </ShippingLocationDialog>
              </div>
              {location.address && (
                <p className="break-words text-sm text-gray-500">
                  {location.address}
                </p>
              )}
            </CardHeader>
            <CardContent>
              <div className="flex justify-between py-5">
                <p>Subtotal:</p>
                <p className="font-medium">{money(subTotal)}</p>
              </div>
              <hr />
              <div className="flex justify-between gap-2 py-5">
                <p>Shipping:</p>
                {hasCoordinates ? (
                  <p className="font-medium">{money(shippingFee)}</p>
                ) : (
                  <p className="text-right text-sm text-gray-500">
                    Select shipping location
                  </p>
                )}
              </div>
              <hr />
              <div className="flex justify-between py-5">
                <p>Total:</p>
                <p className="font-medium">{money(subTotal + shippingFee)}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => router.push("/checkout")}
                className="w-full rounded-full bg-primary-color hover:bg-primary-black/80"
              >
                Proceed to checkout
              </Button>
            </CardFooter>
          </Card>
        </div>
      </MovementElement>
    </div>
  );
};

export default CartContainer;
