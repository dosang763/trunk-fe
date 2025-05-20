import { BaseHTMLAttributes, useCallback, useContext, useEffect, useRef, useState } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { Button } from "../bases/Button";
import { Input } from "../bases/Input";
import Modal from "../bases/Modal";
import { referralActions } from "../../features/referral/referralSlice";
import referralApi from "../../services/query/endpoints/referral";

export interface IAddNewReferralModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    ref?: string;
  };
}

const AddNewReferralModal = ({ container, propsState }: IAddNewReferralModalProps) => {
  const { ref } = propsState;
  const dispatch = useAppDispatch();
  const { listReferral, refLinkLimit, bRequireRegisterRefCode, bRefCodeExisted } = useAppSelector(
    (state) => state.referral,
  );
  const { lang } = useContext(AppContext).state;
  const inputRef = useRef<HTMLInputElement>(null);
  const [refCode, setRefCode] = useState<string>(ref || "");
  const [errorMsg, setErrMsg] = useState<string>("");
  const [addNewReferral] = referralApi.useAddNewReferralMutation();

  const validateRefCode = useCallback(
    (value: string) => {
      try {
        const ref = value.trim();
        if (
          listReferral.includes(`${process.env.NEXT_PUBLIC_LINK_FOR_REF}${ref}`) ||
          bRefCodeExisted
        ) {
          setErrMsg(
            "The referral code you entered already exists. Please try using different characters.",
          );
          return false;
        } else if (/^\d+$/.test(ref)) {
          setErrMsg(
            "The referral code cannot only consist of numbers. Please use letters and special characters with the numbers to create your referral code.",
          );
          return false;
        } else if (ref.length < 4 || ref.length > 12) {
          setErrMsg(
            "The length of the string of characters can only be between 4 and 12 characters. Please try again.",
          );
          return false;
        } else if (/\W/.test(ref)) {
          setErrMsg(
            "For special characters, only the underscore bar(_) is allowed. Please try again.",
          );
          return false;
        } else {
          setErrMsg("");
          return true;
        }
      } catch (e) {
        setErrMsg("Invalid Referral Code");
        return false;
      }
    },
    [listReferral, bRefCodeExisted],
  );

  const handleChangeInput = useCallback(
    (value: string) => {
      setErrMsg("");
      dispatch(referralActions.setBRefCodeExisted(false));
      setRefCode(value);
    },
    [dispatch],
  );

  const handleClickCancel = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleClickRegister = useCallback(async () => {
    await addNewReferral({ name: refCode, isChecking: true });
    dispatch(referralActions.setBRequireRegisterRefCode(true));
  }, [dispatch, refCode, addNewReferral]);

  useEffect(() => {
    if (bRequireRegisterRefCode) {
      const isValid = validateRefCode(refCode);
      if (isValid) {
        dispatch(modalSliceActions.shiftFromQueue());
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-register-referral-code",
            propsState: { refCode },
          }),
        );
      }
      dispatch(referralActions.setBRequireRegisterRefCode(false));
    }
  }, [bRequireRegisterRefCode, dispatch, refCode, validateRefCode]);

  return (
    <Modal
      container={container}
      bCloseBtn={false}
      className="w-[335px] lg:w-[435px] !py-[25px] !px-[25px] lg:!py-[50px] lg:!px-[50px]"
    >
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["profile/popup-referral-code"]}
        </div>
        <div className="mt-9 w-full flex flex-col">
          {listReferral.length < refLinkLimit ? (
            <>
              <div className="w-full text-left text-[18px] text-black dark:text-white font-normal mb-[4px]">
                {process.env.NEXT_PUBLIC_LINK_FOR_REF}
              </div>
              <div className="w-full justify-self-end self-center">
                <Input
                  type="text"
                  ref={inputRef}
                  className="w-full"
                  placeholder={lang["profile/popup-referral-code-placeholder"]}
                  value={refCode}
                  onChange={(e) => handleChangeInput(e.target.value)}
                  maxLength={100}
                />
              </div>
              <div className="text-main text-h8 text-left w-full mt-2">{errorMsg}</div>
            </>
          ) : (
            <div className="w-full text-center text-[#D72E33] font-normal px-3">
              {lang["profile/warning-ref-limit"]}
            </div>
          )}
          <Button
            onClick={handleClickCancel}
            className="contained-default w-full mt-8 fill-secondary-btn h-10 rounded-[10px]"
          >
            <div className="ml-2">{lang["button/cancel"]}</div>
          </Button>
          {listReferral.length < refLinkLimit && (
            <Button
              onClick={handleClickRegister}
              className="contained-primary w-full mt-2 fill-secondary-btn h-10 rounded-[10px]"
              disabled={!refCode || errorMsg !== ""}
            >
              <div className="ml-2">{lang["button/regiter"]}</div>
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default AddNewReferralModal;
