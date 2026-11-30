import React from "react";
import AccountSettings from "./_components/AccountSettings";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Settings",
  description: "Manage your Discount Me profile, billing address and password.",
};

const AccountSettingPage = () => {
  return <AccountSettings></AccountSettings>;
};

export default AccountSettingPage;
