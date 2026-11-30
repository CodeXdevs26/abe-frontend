import Image from "next/image";
import logo from "@/assets/image/logo.png";

import Link from "next/link";
import Container from "../ui/container";

const Footer = () => {
  return (
    <footer className="bg-primary-black py-12 md:py-16">
      <Container>
        <div className="flex flex-col flex-wrap justify-center gap-x-2 gap-y-10 md:flex-row xl:justify-between">
          {/* Logo and description */}
          <div>
            <Image
              src={logo}
              alt="Discount Me"
              width={1200}
              height={1200}
              className="h-auto w-auto"
            />
            <p className="mt-4 max-w-[320px] text-primary-white/70">
              Discover local restaurants and order your favourite meals for
              delivery, pickup or dine in.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-16 gap-y-8 lg:gap-x-28">
            <div>
              <h3 className="mb-4 font-semibold text-primary-white">Account</h3>
              <ul className="space-y-2 text-primary-white">
                <li>
                  <Link href="/user/profile">My Account</Link>
                </li>
                <li className="flex gap-x-1">
                  <Link href="/sign-in">Login</Link>/
                  <Link href="/sign-up">Register</Link>
                </li>
                <li>
                  <Link href="/cart">Cart</Link>
                </li>
                <li>
                  <Link href="/menu-items">Shop</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-primary-white">
                Quick Links
              </h3>
              <ul className="space-y-2 text-primary-white">
                <li>
                  <Link href="/about-us">About Us</Link>
                </li>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-condition">Terms Of Use</Link>
                </li>
                <li>
                  <Link href="/support">Contact &amp; Support</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
