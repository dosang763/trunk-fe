import { useRouter } from "next/router";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import CharacterMintItem from "../CharacterMintItem";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IMintCharacterSuccessProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onCloseHandler?: () => void;
  };
}

const MintCharacterSuccessModal = ({ container, propsState }: IMintCharacterSuccessProps) => {
  const { onCloseHandler } = propsState;
  const router = useRouter();
  const dispatch = useAppDispatch();
  const mintState = useAppSelector((state) => state.mint);
  const { lang } = useContext(AppContext).state;

  const handleViewInCollection = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    router.push(`${ROUTER.MY_CHARACTER}/${mintState.newCharacter?.nft?.id}?tab=my-collection`);
  }, [dispatch, mintState.newCharacter?.nft?.id, router]);

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="lg:w-[660px] h-[700px] lg:h-[805px] overflow-y-auto lg:overflow-y-hidden overflow-x-hidden"
    >
      <div className="flex flex-col justify-center items-center w-full">
        <div
          className="flex justify-center w-[400px] h-[150px] bg-bottom bg-no-repeat mb-4"
          style={{
            backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/minted-success.svg')`,
          }}
        ></div>
        <div className="text-h4 font-semibold text-center text-black mb-10 dark:text-white">
          {lang["modal/you-ve-minted-a-new-char"]}
        </div>
        <div className="relative">
          <CharacterMintItem
            isFlex
            title={mintState.newCharacter?.nft?.id || 0}
            image={mintState.newCharacter?.nft?.imageUrl || ""}
            level={mintState.newCharacter?.level || 0}
            // iconRarity={
            //     getRarityCollection(mintState.newCharacter?.rarity || "0")?.icon
            // }
            // rarity={getRarity(mintState.newCharacter?.rarity || "0")?.name}
            rarity={mintState.newCharacter?.rarity || "0"}
            mintCount={mintState.newCharacter?.mintCount}
            totalCount={mintState.newCharacter?.totalCount}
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
              <b className="dark:text-white">{mintState.newCharacter?.memory || 0}</b>
              <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/memory"]}</p>
            </div>
            <div className="flex gap-2">
              <b className="dark:text-white">{mintState.newCharacter?.luck || 0}</b>
              <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/luck"]}</p>
            </div>
          </div>
          <div>
            <div className="flex gap-2">
              <b className="dark:text-white">{mintState.newCharacter?.focus || 0}</b>
              <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/focus"]}</p>
            </div>
            <div className="flex gap-2">
              <b className="dark:text-white">{mintState.newCharacter?.endurance || 0}</b>
              <p className="text-black opacity-70 dark:text-gray-dm">{lang["modal/endurance"]}</p>
            </div>
          </div>
        </div>

        <div className="mt-[25px] flex flex-row items-center justify-center w-full mb-14 z-10">
          <Button
            className="contained-primary ml-[7.5px] w-[140px] h-10"
            onClick={handleViewInCollection}
          >
            {lang["button/view-in-collection"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MintCharacterSuccessModal;
