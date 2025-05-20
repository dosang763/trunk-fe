import { useRouter } from "next/router";
import { useCallback, useContext } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import userApi from "../../services/query/endpoints/user";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";
import { IConfirmRefillHPModalProps } from "./ConfirmRefillHPModal";

const tokenRefillHp: Record<string, string> = {
  0: "EP",
  1: "FLKZ",
};

const ConfirmRefillHPR2eModal = ({ container, propsState }: IConfirmRefillHPModalProps) => {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const router = useRouter();

  const { data, isFetching } = userApi.useGetUserRefillHPCostQuery({});

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  return (
    <Protector>
      <Modal bCloseBtn={false} container={container} className="w-[435px] !p-[25px] lg:!p-[50px]">
        {isFetching ? (
          <div className="py-[2px] px-[10px] rounded-[5px] flex flex-col justify-center items-center h-full mt-10 lg:mt-0 w-full">
            <div className="w-[35px] h-[37px] animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
          </div>
        ) : (
          <div className="w-full">
            <div className="text-center text-h4 font-semibold dark:text-white">
              {lang["modal/refill-hp"]}
            </div>
            <div className="mt-9 text-base w-full">
              <div className="flex flex-row justify-between items-center">
                <div className="text-black/70 dark:text-[#898989]">{lang["modal/current-hp"]}</div>
                <div className="text-black font-semibold dark:text-white">
                  {`${parseFloat(propsState.currentHP)} / 100`}
                </div>
              </div>
              <div className="flex flex-row justify-between items-center mt-[20px]">
                <div className="text-black/70 dark:text-[#898989]">{lang["modal/refill-cost"]}</div>
                {data && (
                  <div className="text-black font-semibold dark:text-white">
                    {`${data.data.totalRefillCost} ${tokenRefillHp[data.data.tokenRefillHp]}`}
                  </div>
                )}
              </div>
              <div className="mt-9 flex flex-col gap-[10px] items-center w-full">
                <Button
                  className="outlined-gray w-full h-10 dark:border-[#4E5156]"
                  onClick={handleOnClickCancelButton}
                >
                  {lang["button/cancel"]}
                </Button>
                <Button
                  disabled={isFetching || parseFloat(propsState.currentHP) === 100}
                  className="contained-primary w-full h-10"
                  onClick={() => router.push(ROUTER.MY_CHARACTERS)}
                >
                  {lang["button/confirm"]}
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Protector>
  );
};

export default ConfirmRefillHPR2eModal;
