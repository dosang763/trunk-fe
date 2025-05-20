import BigNumber from "bignumber.js";
import { BaseHTMLAttributes, useCallback, useContext, useEffect, useMemo } from "react";
import AppContext from "../../contexts/AppContext";
import { equipmentUpgradeActions } from "../../features/equipmentUpgrade/equipmentUpgradeSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import equipmentApi from "../../services/query/endpoints/equipment";
import { getTokenIcon, getTokenName } from "../../utils/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IUpgradeEquipmentModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const UpgradeEquipmentModal = ({ container, propsState }: IUpgradeEquipmentModalProps) => {
  const { onConfirmHandler, onCloseHandler } = propsState;
  const dispatch = useAppDispatch();
  const { myProfile } = useAppSelector((state) => state.profile);
  const { userProfile } = myProfile;
  const { lang } = useContext(AppContext).state;

  const { firstEquipmentID, firstEquipmentItem, equipments, upgradeFee } = useAppSelector(
    (state) => state.equipmentUpgrade,
  );

  const twoEquipments = equipments.map((equip) => {
    return Number(equip.id);
  });

  const [setUpgrade, { isSuccess, isError }] = equipmentApi.useSetUpgradeMutation();

  const isInsufficientBalance = useMemo(() => {
    if (upgradeFee.costToken === "0") {
      if (new BigNumber(userProfile?.RTAvailable || "0").lt(upgradeFee.upgradeCost)) return true;
    }
    if (upgradeFee.costToken === "1") {
      if (new BigNumber(userProfile?.GTAvailable || "0").lt(upgradeFee.upgradeCost)) return true;
    }
    return false;
  }, [
    upgradeFee.costToken,
    upgradeFee.upgradeCost,
    userProfile?.GTAvailable,
    userProfile?.RTAvailable,
  ]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleConfirmUpgradeEquipment = useCallback(async () => {
    onConfirmHandler && onConfirmHandler();
    await setUpgrade({
      nftIds: [Number(firstEquipmentID), ...twoEquipments],
    });
    dispatch(equipmentUpgradeActions.setClearUpgradeEquipmentsData());
  }, [firstEquipmentID, dispatch, setUpgrade, twoEquipments, onConfirmHandler]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/upgrade-equipment-success",
          propsState: {
            onCloseHandler,
          },
        }),
      );
      dispatch(equipmentUpgradeActions.setDefaultUpgradeEquipment());
    }
  }, [dispatch, isSuccess, onCloseHandler]);

  useEffect(() => {
    if (isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [dispatch, isError]);

  return (
    <Modal container={container} className="w-[500px] lg:h-[500px] lg:overflow-y-hidden">
      <div className="w-full mt-12 lg:px-10">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/upgrade-equipment"]}
        </div>
        <div className="ml-auto mr-auto mt-9 w-[80px] h-[80p]">
          {getTokenIcon(upgradeFee.costToken)}
        </div>
        <div className="flex justify-center text-secondary-1 font-semibold text-2xl mt-[10px]">
          {`${upgradeFee.upgradeCost} ${getTokenName(upgradeFee.costToken)}`}
        </div>
        <div className="mt-9 w-full">
          <div className="flex flex-row justify-between items-center">
            <div className="text-base opacity-70 dark:text-white">{lang["modal/burn"]}</div>
            <div className="text-black font-semibold text-base dark:text-white">
              {lang["modal/3-equipment"]} ({lang["modal/level"]}{" "}
              {firstEquipmentItem.equipment?.level || 0})
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-base opacity-70 dark:text-white">{lang["modal/result"]}</div>
            <div className="text-black font-semibold text-base dark:text-white">
              {lang["modal/1-new-equipment"]} ({lang["modal/level"]}{" "}
              {new BigNumber(firstEquipmentItem.equipment?.level || 0).plus(1).toFixed() || ""})
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="w-1/2"></div>
            <div className="text-sm text-main">
              {isInsufficientBalance && "Insufficient balance"}
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-row items-center w-full lg:mb-14">
          <Button
            className="outlined-gray mr-[7.5px] w-1/2 h-10 dark:border-[#4E5156]"
            onClick={handleOnClickCancelButton}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            onClick={handleConfirmUpgradeEquipment}
            className="contained-primary ml-[7.5px] w-1/2 h-10"
            disabled={isInsufficientBalance}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default UpgradeEquipmentModal;
