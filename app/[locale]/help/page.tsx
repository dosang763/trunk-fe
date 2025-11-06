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
  searchParams: Promise<{ tab: string; id?: string }>;
}) => {
  const { tab, id } = await searchParams;

  return (
    <UserLayout>
      <Help tab={tab} id={id} />
    </UserLayout>
  );
};

export default Page;
