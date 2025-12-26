import Help from "@/components/pages/help/Help";
import { tabList } from "@/components/pages/help/helper";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Notifications – Smiletoon`,
    keywords: ["Smiletoon", "notifications", "help"],
    description:
      "Learn about Smiletoon notifications and how to manage updates and alerts.",
  };
}

const Page = () => {
  return <Help tab={tabList[0].value} />;
};

export default Page;
