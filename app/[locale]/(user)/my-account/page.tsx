import MyAccount from "@/components/pages/my-account/MyAccount";

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab: string }>;
}) => {
  const { tab } = await searchParams;
  return <MyAccount tab={tab} />;
};

export default Page;
