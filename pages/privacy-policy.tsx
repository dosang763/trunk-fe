import { NextPage } from "next";
import DefaultLayout from "../app/components/layouts/DefaultLayout";
import PrivacyPolicyComponent from "../app/components/PrivacyPolicyComponent";

const PrivacyPolicy: NextPage = () => {
  return (
    <DefaultLayout title="Privacy Policy" description="Read profile" bHeaderAlwaysOnTop>
      <div className="p-0 lg:py-12 px-0 lg:px-8 h-full">
        <PrivacyPolicyComponent />
      </div>
    </DefaultLayout>
  );
};

export default PrivacyPolicy;
