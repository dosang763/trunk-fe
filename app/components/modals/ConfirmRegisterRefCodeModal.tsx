import { BaseHTMLAttributes, useCallback, useContext, useState } from "react";
import Modal from "../bases/Modal";
import AppContext from "../../contexts/AppContext";
import { Button } from "../bases/Button";
import { useAppDispatch } from "../../hooks/common";
import { modalSliceActions } from "../../features/modal/modal";
import referralApi from "../../services/query/endpoints/referral";
import LoadingIcon from "../icons/LoadingIcon";

export interface IConfirmRegisterRefCodeModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    refCode: string;
  };
}

const ConfirmRegisterRefCodeModal = ({
  container,
  propsState,
}: IConfirmRegisterRefCodeModalProps) => {
  const dispatch = useAppDispatch();
  const { refCode } = propsState;
  const { lang } = useContext(AppContext).state;
  const [addNewReferral] = referralApi.useAddNewReferralMutation();
  const [getListReferral] = referralApi.useLazyGetListReferralQuery();
  const [bLoading, setLoading] = useState<boolean>(false);

  const handleClickCancel = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/referral-code",
        propsState: { ref: refCode },
      }),
    );
  }, [dispatch, refCode]);

  const handleClickConfirm = useCallback(async () => {
    setLoading(true);
    await addNewReferral({ name: refCode, isChecking: false });
    await getListReferral(undefined);
    setLoading(false);
    dispatch(modalSliceActions.clearAll());
  }, [dispatch, addNewReferral, getListReferral, refCode]);

  return (
    <Modal
      container={container}
      bCloseBtn={false}
      className="w-[335px] lg:w-[435px] !py-[25px] !px-[25px] lg:!py-[50px] lg:!px-[50px]"
    >
      <div className="flex flex-col w-full gap-6">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["profile/popup-referral-code"]}
        </div>
        <div className="w-full text-left text-[18px] text-black dark:text-white font-normal mb-[4px]">
          {lang["profile/confirm-ref-code"]}
        </div>
        <div className="w-full flex flex-col gap-2">
          <Button
            onClick={handleClickCancel}
            className="contained-default w-full mt-8 fill-secondary-btn h-10 rounded-[10px]"
          >
            <div className="ml-2">{lang["button/cancel"]}</div>
          </Button>
          <Button
            onClick={handleClickConfirm}
            className="contained-primary w-full fill-secondary-btn h-10 rounded-[10px] flex items-center justify-center gap-2"
          >
            {bLoading && (
              <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                <LoadingIcon className="fill-icon animate-spin" />
              </div>
            )}
            <div className="ml-2">
              {!bLoading ? lang["button/confirm"] : lang["button/confirming"]}
            </div>
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmRegisterRefCodeModal;
