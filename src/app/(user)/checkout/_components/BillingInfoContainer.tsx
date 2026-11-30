"use client";
import MovementElement from "@/components/animation/MovementElement";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CountryStateCitySelector from "@/components/ui/country-state-city-selector";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PhoneInput } from "@/components/ui/phone-number-input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useGetCartsQuery } from "@/redux/apis/cartApi";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import ShippingLocationDialog from "../../cart/_components/ShippingLocationDialog";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { useGetMyBillingAddressQuery } from "@/redux/apis/profileApi";
import Spinner from "@/components/animation/spinner";
import { useCreatePaymentSessionMutation } from "@/redux/apis/paymentApi";
import handleMutation from "@/utils/handleMutation";
import { useCreateOrderMutation } from "@/redux/apis/orderApi";
import { toast } from "sonner";
import useShippingLocation from "@/hooks/useShippingLocation";
import Link from "next/link";

type TFulfillment = "delivery" | "pickup" | "dine_in";

interface CheckoutFormInputs {
  name: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  street_address: string;
  house_no: string;
  zip_code: string;
  shipping_name: string;
  shipping_email: string;
  shipping_phone_number: string;
}

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const FULFILLMENT_OPTIONS: { value: TFulfillment; label: string }[] = [
  { value: "delivery", label: "Delivery" },
  { value: "pickup", label: "Pickup" },
  { value: "dine_in", label: "Dine in" },
];

const PAYMENT_METHODS = [
  { id: "pay-stripe", name: "Card (Stripe)", value: "stripe" },
  { id: "pay-cash", name: "Cash On Delivery", value: "cash" },
];

const money = (value: number) => `$${Number(value || 0).toFixed(2)}`;

const CheckoutForm = ({ billing }: { billing: any }) => {
  const router = useRouter();
  const { location, setLocation, hasCoordinates, isReady } =
    useShippingLocation();
  const [fulfillment, setFulfillment] = useState<TFulfillment>("delivery");
  const [paymentMethod, setPaymentMethod] = useState("stripe");

  const { data, isLoading: isCartLoading } = useGetCartsQuery(
    hasCoordinates ? `userCoords=${location.longitude},${location.latitude}` : "",
    { skip: !isReady }
  );
  const carts: any[] | undefined = data?.data?.result;

  const [createOrder, { isLoading: isOrderCreating }] =
    useCreateOrderMutation();
  const [createPaymentSession, { isLoading: isPaymentCreating }] =
    useCreatePaymentSessionMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
  } = useForm<CheckoutFormInputs>({
    defaultValues: {
      name: billing?.name || "",
      email: billing?.email || "",
      phone: billing?.phone || "",
      shipping_name: billing?.name || "",
      shipping_email: billing?.email || "",
      shipping_phone_number: billing?.phone || "",
    },
  });

  const isDelivery = fulfillment === "delivery";
  const subTotal = (carts || []).reduce(
    (acc, cart) => acc + Number(cart?.subtotal || 0),
    0
  );
  const shippingFee = isDelivery && hasCoordinates
    ? Number(data?.data?.totalShippingFee || 0)
    : 0;
  const total = subTotal + shippingFee;

  const onSuccess = ({ data }: { data: { url: string } }) => {
    router.push(data?.url);
  };
  const createOrderSuccess = () => {
    router.push("/payment-success?method=cash");
  };

  const onSubmit: SubmitHandler<CheckoutFormInputs> = async (formData) => {
    if (!carts?.length) {
      toast.error("Your cart is empty");
      return;
    }
    if (isDelivery && (!hasCoordinates || !location.address)) {
      toast.error("Please select your delivery location on the map");
      return;
    }

    const {
      shipping_name,
      shipping_email,
      shipping_phone_number,
      ...billingData
    } = formData;

    const items = carts.map((item: any) => ({
      product: item?.product?._id,
      store: item?.product?.store?._id,
      name: item?.product?.name,
      shipping_fee: isDelivery ? item?.shippingFee : 0,
      amount: item?.product?.price,
      quantity: item?.quantity,
    }));

    const orderData: Record<string, unknown> = {
      isWeb: true,
      fulfillment_type: fulfillment,
      billing_address: billingData,
      items,
      payment_method: paymentMethod,
    };

    if (isDelivery) {
      orderData.shipping_address = {
        name: shipping_name,
        email: shipping_email,
        phone: shipping_phone_number,
        address: location.address,
        location_coordinates: {
          latitude: location.latitude,
          longitude: location.longitude,
        },
      };
    }

    if (paymentMethod === "stripe") {
      handleMutation(
        orderData,
        createPaymentSession,
        "Placing order...",
        onSuccess
      );
    } else {
      handleMutation(
        orderData,
        createOrder,
        "Placing order...",
        createOrderSuccess
      );
    }
  };

  const phoneField = (name: "phone" | "shipping_phone_number") => (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <PhoneInput
          // @ts-ignore
          value={field.value}
          onChange={field.onChange}
          international
        />
      )}
    />
  );

  const isPlacing = isOrderCreating || isPaymentCreating;

  if (isCartLoading || !isReady) {
    return <Spinner size="120px" className="py-32" />;
  }

  if (!carts || carts.length === 0) {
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
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-y-5 xl:grid-cols-3 xl:gap-x-7"
        >
          <div className="space-y-12 rounded px-2 py-5 shadow-sm xl:col-span-2">
            {/* fulfillment */}
            <div>
              <h1 className="mb-4 text-2xl font-bold text-primary-black md:text-3xl lg:text-4xl">
                How do you want your order?
              </h1>
              <RadioGroup
                value={fulfillment}
                onValueChange={(value) => setFulfillment(value as TFulfillment)}
                className="flex flex-wrap gap-x-6 gap-y-2"
              >
                {FULFILLMENT_OPTIONS.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem
                      value={option.value}
                      id={`fulfillment-${option.value}`}
                    />
                    <Label htmlFor={`fulfillment-${option.value}`}>
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div>
              <h1 className="mb-6 text-2xl font-bold text-primary-black md:text-3xl lg:text-4xl">
                Billing Information
              </h1>
              <div className="grid w-full items-center gap-4">
                <div className="flex flex-1 flex-col space-y-1.5">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Name"
                    className="bg-primary-light-gray"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div className="relative grid w-full items-center gap-1.5">
                  <Label className="mb-1 block font-semibold text-primary-black">
                    Address
                  </Label>
                  <CountryStateCitySelector
                    control={control}
                    userAddress={{
                      country: billing?.country,
                      state: billing?.state,
                      city: billing?.city,
                      street_address: billing?.street_address,
                      house_no: billing?.house_no,
                      zip_code: billing?.zip_code,
                    }}
                    register={register}
                    setValue={setValue}
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div className="flex flex-1 flex-col space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      placeholder="Email Address"
                      className="bg-primary-light-gray"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: EMAIL_PATTERN,
                          message: "Please enter a valid email address",
                        },
                      })}
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col space-y-1.5">
                    <Label>Phone Number</Label>
                    {phoneField("phone")}
                  </div>
                </div>
              </div>
            </div>

            {isDelivery ? (
              <div>
                <h1 className="mb-6 text-2xl font-bold text-primary-black md:text-3xl lg:text-4xl">
                  Shipping Information
                </h1>
                <div className="grid w-full items-center gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-1 flex-col space-y-1.5">
                      <Label htmlFor="shipping_name">Name</Label>
                      <Input
                        id="shipping_name"
                        placeholder="Name"
                        className="bg-primary-light-gray"
                        {...register("shipping_name", {
                          required: "Name is required",
                        })}
                      />
                      {errors.shipping_name && (
                        <p className="text-sm text-red-500">
                          {errors.shipping_name.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col space-y-1.5">
                      <Label htmlFor="shipping_email">Email</Label>
                      <Input
                        id="shipping_email"
                        placeholder="Email Address"
                        className="bg-primary-light-gray"
                        {...register("shipping_email", {
                          required: "Email is required",
                          pattern: {
                            value: EMAIL_PATTERN,
                            message: "Please enter a valid email address",
                          },
                        })}
                      />
                      {errors.shipping_email && (
                        <p className="text-sm text-red-500">
                          {errors.shipping_email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                    <div className="flex flex-1 flex-col space-y-1.5">
                      <Label>Phone Number</Label>
                      {phoneField("shipping_phone_number")}
                    </div>

                    <div className="flex items-end gap-2">
                      <div className="w-full min-w-0">
                        <Label htmlFor="shipping_address">Delivery location</Label>
                        <Input
                          readOnly
                          value={location.address}
                          id="shipping_address"
                          placeholder="Select a location on the map"
                          className="h-10 bg-primary-light-gray"
                        />
                      </div>
                      <ShippingLocationDialog
                        location={location}
                        onChange={setLocation}
                      >
                        <Button
                          type="button"
                          aria-label="Choose delivery location"
                          className="px-4 py-5"
                        >
                          <Pencil size={25} />
                        </Button>
                      </ShippingLocationDialog>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-600">
                {fulfillment === "pickup"
                  ? "You will pick this order up from the restaurant, so no delivery location is needed."
                  : "You will dine in at the restaurant. A voucher is issued once the order is paid."}
              </p>
            )}
          </div>

          {/* order summary */}
          <Card className="h-fit shadow-md duration-300 hover:border hover:border-gray-400">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <div className="flex justify-between pb-5">
                  <p>Subtotal:</p>
                  <p className="font-medium">{money(subTotal)}</p>
                </div>
                <hr />
                <div className="flex justify-between py-5">
                  <p>Shipping:</p>
                  <p className="font-medium">
                    {isDelivery && !hasCoordinates
                      ? "Select location"
                      : money(shippingFee)}
                  </p>
                </div>
                <hr />
                <div className="flex justify-between py-5">
                  <p>Total:</p>
                  <p className="font-medium">{money(total)}</p>
                </div>
                <p className="pb-4 text-xs text-gray-500">
                  Any discount you are eligible for is applied when the order is
                  processed.
                </p>
              </div>

              <Label className="text-xl">Payment Method</Label>
              <RadioGroup
                className="mt-4"
                value={paymentMethod}
                onValueChange={setPaymentMethod}
              >
                {PAYMENT_METHODS.map((method) => (
                  <div className="flex items-center space-x-2" key={method.id}>
                    <RadioGroupItem value={method.value} id={method.id} />
                    <Label htmlFor={method.id}>{method.name}</Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter>
              <Button
                disabled={isPlacing}
                type="submit"
                className="w-full rounded-full bg-primary-color"
              >
                {isPlacing ? "Placing Order..." : "Place Order"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </MovementElement>
    </div>
  );
};

const BillingInfoContainer = () => {
  const { data: billingData, isLoading } = useGetMyBillingAddressQuery("");

  if (isLoading) return <Spinner size="120px" className="py-32" />;

  return <CheckoutForm billing={billingData?.data} />;
};

export default BillingInfoContainer;
