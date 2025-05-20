import React, { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import Image from "next/image";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import equipmentApi from "../../services/query/endpoints/equipment";
import nftsApi from "../../services/query/endpoints/nfts";
import AppContext from "../../contexts/AppContext";
import characterApi from "../../services/query/endpoints/character";

export interface IConfirmRemoveEquipmentModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: {
    nftCharacterId: number;
    nftEquipmentId: string | number;
    inMyCharactersPage?: boolean;
  };
}

export default function ConfirmRemoveEquipmentModal({
  container,
  onCloseHandler,
  propsState: { nftCharacterId, nftEquipmentId, inMyCharactersPage },
}: IConfirmRemoveEquipmentModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const [setRemoveEquipment, { isSuccess, isError }] =
    equipmentApi.useSetUnEquipEquipmentMutation();
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const [getCharacterList] = characterApi.useLazyGetCharacterListReadToEarnQuery();
  const { query, currentActivatedIdCharacter } = useAppSelector((state) => state.readToEarn);

  const { lang } = useContext(AppContext).state;
  const [getActiveCharacter] = characterApi.useLazyGetActiveCharacterDetailQuery({});

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleRemoveEquipment = useCallback(() => {
    if (!nftEquipmentId) return;

    setRemoveEquipment(nftEquipmentId);
  }, [nftEquipmentId, setRemoveEquipment]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Remove Equipment Succesful.",
          type: "success",
        }),
      );
      if (inMyCharactersPage) {
        const args = {
          page: query.page,
          limit: query.limit,
        };

        getCharacterList({ ...args });
        if (currentActivatedIdCharacter === nftCharacterId) {
          getActiveCharacter(undefined);
        }
      }
      getCharacter({
        nftId: nftCharacterId,
        type: "collection",
      });
    }
  }, [
    dispatch,
    getCharacter,
    isSuccess,
    nftCharacterId,
    getCharacterList,
    inMyCharactersPage,
    query,
    getActiveCharacter,
    currentActivatedIdCharacter,
  ]);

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
    <Protector>
      <Modal
        onCloseHandler={onCloseHandler}
        container={container}
        className="lg:w-[450px] lg:overflow-hidden"
      >
        <div className="lg:py-[26px] lg:px-[46px] lg:w-[410px]">
          <div className="flex justify-center items-center">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/abort-selling.png`}
              alt=""
              width={120}
              height={120}
            />
          </div>
          <div className="text-h4 font-semibold text-center mt-5 dark:text-white">
            {lang["modal/remove-equipment"]}
          </div>
          <div className="text-base text-center mt-2 dark:text-white">
            {lang["modal/are-you-sure-want-to-remove"]}
          </div>
          <div className="flex gap-x-4 mt-9">
            <Button
              className="contained-default flex-1 h-10 text-base"
              onClick={handleOnClickCancelButton}
            >
              {lang["button/cancel"]}
            </Button>
            <Button
              className="contained-primary flex-1 h-10 text-base"
              onClick={handleRemoveEquipment}
            >
              {lang["button/confirm"]}
            </Button>
          </div>
        </div>
      </Modal>
    </Protector>
  );
}
