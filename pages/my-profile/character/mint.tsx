import { NextPage } from "next";
import Protector from "../../../app/components/layouts/Protector";
import DefaultLayout from "../../../app/components/layouts/DefaultLayout";
import MintNewCharacterPage from "../../../app/components/MintNewCharacter";

const EmptyMintPage: NextPage = () => {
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

export default EmptyMintPage;
