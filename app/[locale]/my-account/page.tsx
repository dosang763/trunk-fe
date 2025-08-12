import MyAccount from "@/components/pages/my-account/MyAccount";
import UserLayout from "@/layouts";
import { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab: string }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { tab } = await searchParams;

  let title = "SmileToon - My Account";

  if (tab) {
    switch (tab) {
      case "account":
        title = "SmileToon - Manage Account";
        break;
      case "subscription":
        title = "SmileToon - Manage Subscription";
        break;

      default:
        title = "SmileToon - My Account";
    }
  }

  return {
    title,
  };
}

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab: string }>;
}) => {
  const { tab } = await searchParams;
  return (
    <UserLayout>
      <MyAccount tab={tab} />
    </UserLayout>
  );
};

export default Page;
