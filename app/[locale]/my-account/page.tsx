import MyAccount from "@/components/pages/my-account/MyAccount";
import UserLayout from "@/layouts";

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
