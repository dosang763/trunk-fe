import Help from "@/components/pages/help/Help";
import { tabList } from "@/components/pages/help/helper";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Terms of Service – Smiletoon`,
    keywords: ["Smiletoon", "terms of service", "help"],
    description:
      "Read Smiletoon Terms of Service and learn how our service works.",
  };
}

const Page = () => {
  return <Help tab={tabList[3].value} />;
};

export default Page;
