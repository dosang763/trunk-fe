import { useRouter } from "next/router";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import CharacterMintItem from "../CharacterMintItem";

export interface IWelcomeGiftModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

const WelcomeGiftModal = ({ container }: IWelcomeGiftModalProps) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { mintCharacter } = useAppSelector((state) => state.character);
  const { lang } = useContext(AppContext).state;

  const channelClosePopup = new BroadcastChannel("close_popup");

  const handleViewMyCharacters = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    router.push(`${ROUTER.MY_CHARACTERS}`);
    channelClosePopup.postMessage("Close popup");
  }, [dispatch, router]);

  return (
    <>
      <Modal
        onCloseHandler={() => {
          channelClosePopup.postMessage("Close popup");
        }}
        container={container}
        className="lg:w-[660px] h-[700px] lg:h-[810px] overflow-y-auto lg:overflow-y-hidden overflow-x-hidden"
      >
        <div className="flex flex-col justify-center items-center w-full">
          <div
            className="flex justify-center w-[400px] h-[150px] bg-bottom bg-no-repeat mb-4"
            style={{
              backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/minted-success.svg')`,
            }}
          ></div>
          <div className="text-h4 font-semibold text-center text-black dark:text-white">
            {lang["welcome-gift/welcome"]}
          </div>
          <div className="text-h4 font-semibold text-center text-black mb-[25px] dark:text-white">
            {lang["welcome-gift/description"]}
          </div>
          <div className="relative">
            <CharacterMintItem
              isFlex
              title={mintCharacter?.nft?.id || 0}
              image={mintCharacter?.nft?.imageUrl || ""}
              level={mintCharacter?.level || 0}
              // iconRarity={
              //     getRarityCollection(mintCharacter.newCharacter?.rarity || "0")?.icon
              // }
              // rarity={getRarity(mintCharacter.newCharacter?.rarity || "0")?.name}
              rarity={mintCharacter?.rarity || "0"}
              mintCount={mintCharacter?.mintCount}
              totalCount={mintCharacter?.totalCount}
              className="relative w-character-card-w mb-8 z-10"
            />
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.5]"
              style={{
                backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/line-effect.svg')`,
              }}
            ></div>
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.6]"
              style={{
                backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/ball-effect.svg')`,
              }}
            ></div>
          </div>
          <div className="flex gap-11">
            <div>
              <div className="flex gap-2">
                <b className="dark:text-white">{mintCharacter?.memory || 0}</b>
                <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/memory"]}</p>
              </div>
              <div className="flex gap-2">
                <b className="dark:text-white">{mintCharacter?.luck || 0}</b>
                <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/luck"]}</p>
              </div>
            </div>
            <div>
              <div className="flex gap-2">
                <b className="dark:text-white">{mintCharacter?.focus || 0}</b>
                <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/focus"]}</p>
              </div>
              <div className="flex gap-2">
                <b className="dark:text-white">{mintCharacter?.endurance || 0}</b>
                <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/endurance"]}</p>
              </div>
            </div>
          </div>

          <div className="mt-[25px] flex flex-row items-center justify-center w-full mb-14 z-10">
            <Button
              className="contained-primary ml-[7.5px] w-[140px] h-10"
              onClick={handleViewMyCharacters}
            >
              {lang["common/mc"]}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default WelcomeGiftModal;
