"use client";
import Image from "next/image";
import logo from "@/assets/image/logo.png";
import { ChevronDown, ShoppingCart, TableOfContents, User } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "../ui/menubar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Container from "../ui/container";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import "./navbar.css";
import { motion } from "framer-motion";
import {
  childrenVariants,
  parentVariants,
} from "../animation/FramerMotionVariant";
import { useGetCategoriesQuery } from "@/redux/apis/productApi";
import { selectUser } from "@/redux/slices/auth/authSlice";
import { useAppSelector } from "@/redux/hooks/hooks";
import useMounted from "@/hooks/useMounted";
import { useGetCartsQuery } from "@/redux/apis/cartApi";
import SearchForm from "./SearchForm";

type TNavCategory = { name: string; _id: string };

const Navbar = () => {
  // The login state lives in the browser, so the first render must match the
  // logged-out HTML the server sent; it is applied right after mounting.
  const mounted = useMounted();
  const storedUser = useAppSelector(selectUser);
  const user = mounted ? storedUser : null;
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { data: cartData } = useGetCartsQuery("", { skip: !user });

  const { data } = useGetCategoriesQuery(undefined);
  const categories: TNavCategory[] | undefined = data?.data;
  const cartCount: number = user ? cartData?.data?.result?.length || 0 : 0;

  useEffect(() => {
    setIsSheetOpen(false);
  }, [pathname]);

  return (
    <>
      <Container>
        <div className="flex items-center justify-between gap-x-3 py-3 md:gap-x-5 2xl:gap-x-16">
          {/* logo image */}
          <div className="shrink-0">
            <Link href={"/"}>
              <Image
                src={logo}
                alt="Discount Me"
                width={1200}
                height={1200}
                className="h-12 w-auto md:h-16 lg:h-auto"
              />
            </Link>
          </div>

          {/* nav link and search bar */}
          <div className="flex flex-1 items-center justify-center gap-10">
            <SearchForm className="hidden w-2/3 max-w-md lg:flex xl:w-1/2" />

            <nav aria-label="Main">
              <ul className="hidden items-center gap-8 text-primary-black xl:flex">
                <li>
                  <Menubar className="w-fit border-none bg-transparent shadow-none">
                    <MenubarMenu>
                      <MenubarTrigger className="btn-shine cursor-pointer truncate text-primary-black duration-500 hover:p-0 hover:text-white">
                        All Items
                        <ChevronDown className="ml-3" size={20} />
                      </MenubarTrigger>
                      <MenubarContent>
                        <motion.div
                          initial={{ y: "-10%", opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: "-10%", opacity: 0 }}
                        >
                          <motion.ul
                            variants={parentVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                          >
                            <motion.li variants={childrenVariants}>
                              <Link href={`/menu-items`}>
                                <MenubarItem className="max-w-[180px]">
                                  All Items
                                </MenubarItem>
                              </Link>
                              <hr />
                            </motion.li>
                            {categories?.map((category) => (
                              <motion.li
                                variants={childrenVariants}
                                key={category._id}
                              >
                                <Link
                                  href={`/menu-items?category=${category._id}`}
                                >
                                  <MenubarItem className="max-w-[180px]">
                                    {category.name}
                                  </MenubarItem>
                                </Link>
                                <hr />
                              </motion.li>
                            ))}
                          </motion.ul>
                        </motion.div>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </li>

                {user && (
                  <li className="duration-100">
                    <Link href="/coupon" className="btn-shine truncate">
                      Vouchers
                    </Link>
                  </li>
                )}
                <li className="duration-100">
                  <Link href="/support" className="btn-shine truncate">
                    Support
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* nav icons */}
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href={"/cart"}
              className="relative p-1"
              aria-label={`Cart, ${cartCount} items`}
            >
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary-color text-xs text-white">
                  {cartCount}
                </span>
              )}
              <ShoppingCart />
            </Link>
            {user ? (
              <Link href={"/user/profile"} aria-label="My account">
                <User></User>
              </Link>
            ) : (
              <Link href={"/sign-in"}>Login</Link>
            )}

            {/* small device menu */}
            <div className="xl:hidden">
              <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                  <button type="button" aria-label="Open menu" className="p-1">
                    <TableOfContents size={24} />
                  </button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle className="mx-auto">
                      <Link href={"/"}>
                        <Image
                          src={logo}
                          alt="Discount Me"
                          width={1200}
                          height={1200}
                          className="h-16 w-auto"
                        />
                      </Link>
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                      Site navigation
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-5 grid gap-4 py-4">
                    <SearchForm onSearch={() => setIsSheetOpen(false)} />

                    <nav aria-label="Mobile">
                      <ul className="mx-auto mt-5 flex flex-col items-center gap-y-4 text-primary-black">
                        <li>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button
                                type="button"
                                className="btn-shine flex cursor-pointer items-center rounded px-2"
                              >
                                All Items
                                <ChevronDown className="ml-2" size={20} />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="mx-auto w-56">
                              <DropdownMenuGroup>
                                <Link href={`/menu-items`}>
                                  <DropdownMenuItem>All Items</DropdownMenuItem>
                                </Link>
                                <hr />
                                {categories?.map((category) => (
                                  <div key={category._id}>
                                    <Link
                                      href={`/menu-items?category=${category._id}`}
                                    >
                                      <DropdownMenuItem className="max-w-[180px]">
                                        {category.name}
                                      </DropdownMenuItem>
                                    </Link>
                                    <hr />
                                  </div>
                                ))}
                              </DropdownMenuGroup>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </li>
                        {user && (
                          <li>
                            <Link href="/coupon" className="btn-shine">
                              Vouchers
                            </Link>
                          </li>
                        )}
                        <li>
                          <Link href="/support" className="btn-shine">
                            Support
                          </Link>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </Container>
      <hr />
    </>
  );
};

export default Navbar;
