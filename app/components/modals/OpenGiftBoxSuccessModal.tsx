import classNames from "classnames";
import Image from "next/image";
import { useRouter } from "next/router";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { TEquipmentReceive } from "../../classes/GiftBox";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import { getBonusAttribute } from "../../utils/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Panel from "../commons/Panel";

export interface IOpenGiftBoxSuccessProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TEquipmentReceive;
}

const OpenGiftBoxSuccessModal = ({
  container,
  onCloseHandler,
  propsState,
}: IOpenGiftBoxSuccessProps) => {
  const route = useRouter();
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const handleClickViewInCollection = useCallback(() => {
    route.push(`${ROUTER.MY_EQUIPMENT}/${propsState.nft.id}?tab=my-collection`);
    dispatch(modalSliceActions.shiftFromQueue());
  }, [propsState.nft.id, route, dispatch]);

  return (
    <Modal onCloseHandler={onCloseHandler} container={container} className="lg:w-[660px] !pb-16">
      <div className="flex flex-col justify-center items-center w-full relative">
        <div className="flex justify-center relative w-[320px] lg:w-[485px] h-[217px] -mt-[87px]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/minted-success.svg`}
            alt=""
            width="485px"
            height="217px"
          />
        </div>
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/you-have-gotten-new-equipment"]}
        </div>
        <Panel
          className={classNames(
            "mt-8 z-10 relative w-gift-box-card-w h-gift-box-card-h",
            "bg-cover bg-no-repeat bg-center rounded-t-xl",
          )}
          style={{ backgroundImage: `url(${propsState.nft.imageUrl})` }}
        >
          <div className="absolute top-4 left-5 flex flex-row items-center">
            <div className="w-fit bg-black/30 rounded-md px-2 py-1 text-white font-semibold">
              {`Lvl${propsState.level}`}
            </div>
            <div className="w-fit bg-secondary-2 rounded-md px-2 py-1 ml-1 text-white font-semibold">
              {`#${propsState.nft.id}`}
            </div>
          </div>
        </Panel>
        <div className="text-center text-black dark:text-white font-semibold w-full mt-3 z-10">
          {`${getBonusAttribute(propsState.itemType)} boost +${propsState.bonus}`}
        </div>
        <div className="absolute top-[35%] right-[19%]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/line-effect.svg`}
            alt=""
            width="405px"
            height="356px"
          />
        </div>
        <div className="absolute top-[28%] right-[25%]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/ball-effect.svg`}
            alt=""
            width="369px"
            height="379px"
          />
        </div>
        <Button className="contained-primary h-10 z-10 mt-6" onClick={handleClickViewInCollection}>
          {lang["button/view-in-collection"]}
        </Button>
      </div>
    </Modal>
  );
};

export default OpenGiftBoxSuccessModal;
