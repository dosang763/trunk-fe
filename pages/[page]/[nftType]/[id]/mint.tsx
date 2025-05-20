import { NextPage } from "next";
import DefaultLayout from "../../../../app/components/layouts/DefaultLayout";
import Protector from "../../../../app/components/layouts/Protector";
import MintNewCharacterPage from "../../../../app/components/MintNewCharacter";

const MintPage: NextPage = () => {
  return (
    <Protector>
      <DefaultLayout title="Mint" description="Read profile" bHeaderAlwaysOnTop>
        <div className="lg:h-full">
          <MintNewCharacterPage />
        </div>
      </DefaultLayout>
    </Protector>
  );
};

export default MintPage;
