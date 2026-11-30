import Image from "@/components/ui/safe-image";
import { Card, CardContent } from "../ui/card";
import { TProduct } from "@/types";
import { Loader, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useAddToCartMutation } from "@/redux/apis/cartApi";
import handleMutation from "@/utils/handleMutation";
import { useRouter } from "next/navigation";
import useRequireAuth from "@/hooks/useRequireAuth";

const MenuCard = ({ data }: { data: TProduct }) => {
  const [addToCart, { isLoading }] = useAddToCartMutation();
  const requireAuth = useRequireAuth();

  const router = useRouter();
  const onSuccess = () => {
    setTimeout(() => {
      router.push("/cart");
    }, 400);
  };

  const handleAddToCart = async () => {
    if (!requireAuth()) return;
    const cartData = {
      product: data?._id,
      quantity: 1,
    };
    handleMutation(cartData, addToCart, "Adding to cart...", onSuccess);
  };
  const isOutOfStock = Number(data?.quantity) <= 0;

  return (
    <Card className="w-full overflow-hidden rounded-xl duration-100 ease-in hover:shadow-2xl">
      <CardContent className="relative px-0 pt-6">
        <Link href={`/menu-items/${data?._id}`}>
          <Image
            src={data?.images?.[0] || "/menu.png"}
            alt={data?.name || "menu item"}
            width={1200}
            height={1200}
            className="mx-auto h-[200px] w-auto rounded-xl object-cover"
          ></Image>
          <div className="flex-between mt-4 gap-2 px-4">
            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold">{data?.name}</h1>
              <p className="truncate text-primary-black/80">
                {data?.description}
              </p>
            </div>
            <p className="shrink-0 text-xl font-semibold">${data?.price}</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isLoading || isOutOfStock}
          aria-label={isOutOfStock ? "Out of stock" : "Add to cart"}
          title={isOutOfStock ? "Out of stock" : "Add to cart"}
          className="group absolute right-2 top-2 z-10 rounded-full bg-primary-green p-3 duration-300 ease-in hover:bg-primary-black/70 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <Loader
              className="animate-spin text-white duration-1000 group-hover:scale-110"
              size={22}
            />
          ) : (
            <ShoppingCart
              className="text-white duration-300 ease-in group-hover:scale-110"
              size={22}
            />
          )}
        </button>
      </CardContent>
    </Card>
  );
};

export default MenuCard;
