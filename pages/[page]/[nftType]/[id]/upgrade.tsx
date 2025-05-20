import { NextPage } from "next";
import DefaultLayout from "../../../../app/components/layouts/DefaultLayout";
import Protector from "../../../../app/components/layouts/Protector";
import UpgradeEquipmentPage from "../../../../app/components/UpgradeEquipment";

const EnhancePage: NextPage = () => {
  return (
    <Protector>
      <DefaultLayout title="Upgrade" description="Read profile" bHeaderAlwaysOnTop>
        <UpgradeEquipmentPage />
      </DefaultLayout>
    </Protector>
  );
};

export default EnhancePage;
