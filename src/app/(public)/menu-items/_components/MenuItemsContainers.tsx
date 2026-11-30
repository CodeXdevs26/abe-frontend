"use client";
import MenuCard from "@/components/shared/MenuCard";
import MenuCategories from "@/components/shared/MenuCategories";
import CategorySkeleton from "@/components/skeleton/CategorySkeleton";
import ProductSkeletons from "@/components/skeleton/ProductSkeletons";
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from "@/redux/apis/productApi";
import { useGetSingleStoresQuery } from "@/redux/apis/storeApi";
import { TProduct } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import { Pagination } from "react-pagination-bar";
import useMounted from "@/hooks/useMounted";

const MenuItemsContainers = () => {
  const router = useRouter();
  const mounted = useMounted();
  const pagePostsLimit = 16;
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const category = searchParams.get("category");
  const store = searchParams.get("store");
  const searchTerm = searchParams.get("searchTerm");
  const productParams = {
    searchTerm: searchTerm || undefined,
    limit: pagePostsLimit,
    page: currentPage,
    category: category || undefined,
    store: store || undefined,
  };

  const { data, isLoading } = useGetProductsQuery(productParams);
  const { data: storeData, isLoading: isStoreCategoryLoading } =
    useGetSingleStoresQuery(store, { skip: !store });

  const { data: categoryData, isLoading: isCategoryLoading } =
    useGetCategoriesQuery(undefined);

  const categories = categoryData?.data;

  const products = data?.data?.data;

  const onPageChange = (page: number) => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    if (category) params.set("category", category);
    if (store) params.set("store", store);
    if (searchTerm) params.set("searchTerm", searchTerm);
    router.push(`/menu-items?${params.toString()}`);
  };

  return (
    <div>
      {searchTerm && (
        <h1 className="mb-2 text-xl font-semibold text-primary-black md:text-2xl">
          Results for &quot;{searchTerm}&quot;
        </h1>
      )}
      {!mounted || isCategoryLoading || isStoreCategoryLoading ? (
        <CategorySkeleton />
      ) : (
        <MenuCategories
          data={storeData?.data?.categories || categories || []}
        ></MenuCategories>
      )}

      {/* _____________________ All Restaurants  _____________________ */}

      {!mounted || isLoading ? (
        <div className="md:mt-14 mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 ">
          {new Array(16).fill(0)?.map((product, id) => (
            <div key={id}>
              <ProductSkeletons />
            </div>
          ))}
        </div>
      ) : !products || products?.length < 1 ? (
        <div className="text-center py-20 text-lg text-gray-500">
          No product found!
        </div>
      ) : (
        <div className="md:mt-14 mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 ">
          {products?.map((product: TProduct) => (
            <div key={product?._id} className="flex-center items-start">
              <MenuCard data={product} />
            </div>
          ))}
        </div>
      )}

      {/*pagination  */}
      <div className="mt-10 text-end  ">
        <Pagination
          currentPage={currentPage}
          itemsPerPage={pagePostsLimit}
          onPageChange={onPageChange}
          totalItems={data?.data?.meta?.total}
          pageNeighbours={2}
        />
      </div>
    </div>
  );
};

export default MenuItemsContainers;
