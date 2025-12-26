import Help from "@/components/pages/help/Help";
import { tabList } from "@/components/pages/help/helper";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `FAQ – Smiletoon`,
    keywords: ["Smiletoon", "FAQ", "help"],
    description:
      "Quick answers to common questions about Smiletoon, including account, reading, and subscription.",
  };
}

const Page = () => {
  return <Help tab={tabList[1].value} />;
};

export default Page;
