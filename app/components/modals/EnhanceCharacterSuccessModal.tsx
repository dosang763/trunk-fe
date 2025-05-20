import { useRouter } from "next/router";
import { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import CharacterEnhanceItem from "../CharacterEnhanceItem";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import nftsApi from "../../services/query/endpoints/nfts";

export interface IEnhanceCharacterSuccessProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onCloseHandler?: () => void;
  };
}

const EnhanceCharacterSuccessModal = ({ container, propsState }: IEnhanceCharacterSuccessProps) => {
  const { onCloseHandler } = propsState;
  const router = useRouter();
  const dispatch = useAppDispatch();
  const enhanceState = useAppSelector((state) => state.characterEnhance);
  const { lang } = useContext(AppContext).state;
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();

  const handleViewInCollection = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    router.push(`${ROUTER.MY_CHARACTER}/${enhanceState.newCharacter?.nft?.id}?tab=my-collection`);
  }, [dispatch, enhanceState.newCharacter?.nft?.id, router]);

  useEffect(() => {
    if (enhanceState.newCharacter?.nft?.id)
      getCharacter({ nftId: enhanceState.newCharacter?.nft?.id, type: "collection" });
  }, [enhanceState.newCharacter?.nft?.id]);

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="lg:w-[600px] h-[745px] lg:h-[740px] overflow-y-auto overflow-x-hidden lg:overflow-y-hidden"
    >
      <div className="flex flex-col justify-center items-center w-full">
        <div
          className="flex justify-center w-[400px] h-[120px] bg-bottom bg-no-repeat mb-4"
          style={{
            backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/minted-success.svg')`,
          }}
        ></div>
        <div className="text-h4 font-semibold text-center text-black mb-10 dark:text-white">
          {lang["modal/you-have-got-a-new-char"]}
        </div>
        <div className="relative">
          <CharacterEnhanceItem
            title={enhanceState.newCharacter?.nft?.id}
            image={enhanceState.newCharacter?.nft?.imageUrl || ""}
            level={enhanceState.newCharacter?.level || 0}
            // iconRarity={
            //     getRarityCollection(enhanceState.newCharacter?.rarity || "0").icon
            // }
            // rarity={getRarity(enhanceState.newCharacter?.rarity || "0")?.name}
            rarity={enhanceState.newCharacter?.rarity}
            isId
            isNewCharacter
            className="relative w-character-card-w mb-3 z-10"
            heightCharacter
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
              <b className="dark:text-white">{enhanceState.newCharacter?.memory || 0}</b>
              <p className="text-black opacity-70 dark:text-white">{lang["modal/memory"]}</p>
            </div>
            <div className="flex gap-2">
              <b className="dark:text-white">{enhanceState.newCharacter?.luck || 0}</b>
              <p className="text-black opacity-70 dark:text-white">{lang["modal/luck"]}</p>
            </div>
          </div>
          <div>
            <div className="flex gap-2">
              <b className="dark:text-white">{enhanceState.newCharacter?.focus || 0}</b>
              <p className="text-black opacity-70 dark:text-white">{lang["modal/focus"]}</p>
            </div>
            <div className="flex gap-2">
              <b className="dark:text-white">{enhanceState.newCharacter?.endurance || 0}</b>
              <p className="text-black opacity-70 dark:text-white">{lang["modal/endurance"]}</p>
            </div>
          </div>
        </div>

        <div className="mt-[25px] flex flex-row items-center justify-center w-full mb-5 z-10">
          <Button
            onClick={handleViewInCollection}
            className="contained-primary ml-[7.5px] py-[9px] px-[28px]"
          >
            {lang["button/view-in-collection"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EnhanceCharacterSuccessModal;
