import MyAccount from "@/components/pages/my-account/MyAccount";
import UserLayout from "@/layouts";
import { Metadata } from "next";
import { ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab: string }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { tab } = await searchParams;

  let title = "Trunk - My Account";

  if (tab) {
    switch (tab) {
      case "account":
        title = "Trunk - Manage Account";
        break;
      case "subscription":
        title = "Trunk - Manage Subscription";
        break;

      default:
        title = "Trunk - My Account";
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
