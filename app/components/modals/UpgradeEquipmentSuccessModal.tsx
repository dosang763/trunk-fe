 
import Image from "next/image";
import { useRouter } from "next/router";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { getBonusAttribute } from "../../utils/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import EquipmentUpgradeSuccessItem from "../EquipmentUpgradeSuccessItem";
import nftsApi from "../../services/query/endpoints/nfts";

export interface IUpgradeEquipmentSuccessModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onCloseHandler?: () => void;
  };
}

const UpgradeEquipmentSuccessModal = ({
  container,
  propsState,
}: IUpgradeEquipmentSuccessModalProps) => {
  const { onCloseHandler } = propsState;
  const router = useRouter();
  const dispatch = useAppDispatch();
  const upgradeState = useAppSelector((state) => state.equipmentUpgrade);
  const { lang } = useContext(AppContext).state;
  const [getEquipment] = nftsApi.useLazyGetOneEquipmentQuery();

  const handleViewInCollection = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    router.push(`${ROUTER.MY_EQUIPMENT}/${upgradeState.newEquipment?.nft?.id}?tab=my-collection`);
  }, [dispatch, router, upgradeState.newEquipment?.nft?.id]);

  useEffect(() => {
    if (upgradeState.newEquipment?.nft?.id) getEquipment(upgradeState.newEquipment?.nft?.id);
  }, [upgradeState.newEquipment?.nft?.id]);

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="lg:w-[600px] lg:h-[668px] overflow-y-auto overflow-x-hidden lg:overflow-y-hidden"
    >
      <div className="flex flex-col justify-center items-center w-full">
        <div
          className="flex justify-center w-[400px] h-[120px] bg-bottom bg-no-repeat mb-4"
          style={{
            backgroundImage: `url('${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/minted-success.svg')`,
          }}
        ></div>
        <div className="text-h4 font-semibold text-center text-black mb-5 dark:text-white">
          {lang["modal/you-gotten-new-equipment"]} ({lang["modal/level"]}{" "}
          {upgradeState.newEquipment?.level})
        </div>
        <div>
          <EquipmentUpgradeSuccessItem
            image={upgradeState.newEquipment?.nft?.imageUrl}
            level={upgradeState.newEquipment?.level || ""}
            title={String(upgradeState.newEquipment?.nft?.id)}
            className="w-character-card-w"
          />
          <div className="absolute top-[30%] right-[17%] animate-pulse hidden lg:block">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/line-effect.svg`}
              alt=""
              width="405px"
              height="356px"
            />
          </div>
          <div className="absolute top-[25%] right-[25%] animate-pulse hidden lg:block">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/ball-effect.svg`}
              alt=""
              width="369px"
              height="379px"
            />
          </div>
        </div>
        <div className="text-base font-semibold mt-4 dark:text-white">
          {getBonusAttribute(upgradeState.newEquipment?.itemType || "")} boost +
          {upgradeState.newEquipment?.bonus}
        </div>

        <div className="mt-[15px] flex flex-row items-center justify-center w-full mb-5 z-10">
          <Button
            onClick={handleViewInCollection}
            className="contained-primary ml-[7.5px] py-[9px] px-[28px] leading-[22px]"
          >
            {lang["button/view-in-collection"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default UpgradeEquipmentSuccessModal;
