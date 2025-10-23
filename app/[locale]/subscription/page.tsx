"use client";
import Subscription from "@/components/pages/subscription/Subscription";
import useAuth from "@/hooks/useAuth";
import { useRouter } from "@/i18n/routing";
import UserLayout from "@/layouts";
import { useEffect } from "react";

const Page = () => {
  const router = useRouter();
  const { isAuth, isActiveMyPlan } = useAuth();

  useEffect(() => {
    if (isAuth && isActiveMyPlan) {
      router.back();
    }
  }, [isAuth, isActiveMyPlan]);

  return (
    <UserLayout>
      <Subscription />
    </UserLayout>
  );
};

export default Page;
