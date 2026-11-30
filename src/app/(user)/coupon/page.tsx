import React from "react";
import CouponContainer from "./_components/CouponContainer";
import Container from "@/components/ui/container";

export const metadata = {
  title: "My Vouchers",
  description: "Your dine-in vouchers.",
};

const CouponPage = () => {
  return (
    <Container className="page-padding">
      <h1 className="text-2xl font-bold text-primary-black lg:text-4xl">
        My Vouchers
      </h1>
      <CouponContainer></CouponContainer>
    </Container>
  );
};

export default CouponPage;
