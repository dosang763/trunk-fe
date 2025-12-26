import Help from "@/components/pages/help/Help";
import { tabList } from "@/components/pages/help/helper";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `1:1 Q&A – Smiletoon`,
    keywords: ["Smiletoon", "1:1 Q&A", "help"],
    description:
      "Get support and find answers to questions about Smiletoon services and subscriptions.",
  };
}

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) => {
  const { id } = await searchParams;
  return <Help tab={tabList[2].value} id={id} />;
};

export default Page;
