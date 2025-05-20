import { useCallback, useContext } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import { useRouter } from "next/router";

export interface IConfirmInsufficientTokensProps {
  container: HTMLElement;
  propsState: {
    redirectUrl: string;
  };
}

function ConfirmInsufficientTokens({ container, propsState }: IConfirmInsufficientTokensProps) {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const router = useRouter();

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  return (
    <Modal bCloseBtn={false} container={container} className="w-[335px] !p-8">
      <div className="w-full">
        <div className="text-h4 font-semibold dark:text-white text-center">Insufficient Tokens</div>
        <div className="mt-5 text-base w-full">
          <div className="text-h6 text-[18px] dark:text-white text-center">
            Tokens are required to continue reading.
          </div>
          <div className="mt-9 flex flex-col items-center w-full">
            <Button className="outlined-gray w-full h-10" onClick={handleOnClickCancelButton}>
              {lang["button/cancel"]}
            </Button>
            <Button
              className="contained-primary w-full h-10 mt-2"
              onClick={() => {
                router.push(propsState.redirectUrl);
              }}
            >
              {lang["button/confirm"]}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmInsufficientTokens;
