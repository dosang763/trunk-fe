import Help from "@/components/pages/help/Help";
import UserLayout from "@/layouts";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon - Help",
  };
}

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab: string }>;
}) => {
  const { tab } = await searchParams;

  return (
    <UserLayout hideFooter>
      <Help tab={tab} />
    </UserLayout>
  );
};

export default Page;
