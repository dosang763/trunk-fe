import MyAccount from "@/components/pages/my-account/MyAccount";
import { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Manage Account – Smiletoon`,
    keywords: ["Smiletoon", "manage account", "account settings"],
    description:
      "Update your account settings and personal information on Smiletoon.",
  };
}

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab: string }>;
}) => {
  const { tab } = await searchParams;
  return <MyAccount tab={tab} />;
};

export default Page;
