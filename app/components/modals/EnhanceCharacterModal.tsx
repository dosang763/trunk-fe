import BigNumber from "bignumber.js";
import { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import AppContext from "../../contexts/AppContext";
import { characterEnhanceActions } from "../../features/characterEnhance/characterEnhanceSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import enhanceApi from "../../services/query/endpoints/enhance";
import { getRarity } from "../../utils/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IEnhanceCharacterModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const EnhanceCharacterModal = ({ container, propsState }: IEnhanceCharacterModalProps) => {
  const { onConfirmHandler, onCloseHandler } = propsState;
  const dispatch = useAppDispatch();

  const { firstCharacterID, firstCharacterItem, charactersSelected } = useAppSelector(
    (state) => state.characterEnhance,
  );

  const fourCharacters = charactersSelected.map((char) => {
    return Number(char.id);
  });

  const [enhanceCharacters, { isError, isSuccess }] = enhanceApi.useEnhanceCharactersMutation();

  const { lang } = useContext(AppContext).state;

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleConfirmEnhanceCharacter = useCallback(async () => {
    onConfirmHandler && onConfirmHandler();
    await enhanceCharacters({
      nfts: [Number(firstCharacterID), ...fourCharacters],
    });
    dispatch(characterEnhanceActions.setClearEnhanceCharactersData());
  }, [dispatch, onConfirmHandler, enhanceCharacters, firstCharacterID, fourCharacters]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/enhance-character-success",
          propsState: {
            onCloseHandler,
          },
        }),
      );
      dispatch(characterEnhanceActions.setDefaultEnhanceCharacter());
    }
  }, [dispatch, isSuccess, onCloseHandler]);

  useEffect(() => {
    if (isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(characterEnhanceActions.setDefaultEnhanceCharacter());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [dispatch, isError]);

  return (
    <Modal container={container} className="w-[435px]">
      <div className="w-full mt-12 lg:px-5">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/enhance-character"]}
        </div>
        <div className="mt-9 w-full">
          <div className="flex flex-row justify-between items-center">
            <div className="text-base opacity-70 dark:text-white">{lang["modal/burn"]}</div>
            <div className="text-black font-semibold text-base dark:text-white">
              5 {getRarity(firstCharacterItem.character?.rarity || "").name} characters
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-base opacity-70 dark:text-white">{lang["modal/result"]}</div>
            <div className="text-black font-semibold text-base dark:text-white">
              1{" "}
              {
                getRarity(
                  new BigNumber(firstCharacterItem.character?.rarity || "0").plus(1).toFixed() ||
                    "",
                ).name
              }{" "}
              {lang["modal/character"]}
            </div>
          </div>
        </div>
        <div className="mt-9 flex flex-row items-center w-full mb-[10px] lg:mb-14">
          <Button
            className="outlined-gray mr-[7.5px] w-1/2 h-10 dark:border-[#4E5156]"
            onClick={handleOnClickCancelButton}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            onClick={handleConfirmEnhanceCharacter}
            className="contained-primary ml-[7.5px] w-1/2 h-10"
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EnhanceCharacterModal;
