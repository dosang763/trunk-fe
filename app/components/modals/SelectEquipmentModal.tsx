import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import cn from "classnames";
import Image from "next/image";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";
import { Button } from "../bases/Button";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { modalSliceActions } from "../../features/modal/modal";
import equipmentApi from "../../services/query/endpoints/equipment";
import { equipmentActions } from "../../features/marketplace/equipmentSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import nftsApi from "../../services/query/endpoints/nfts";
import EquipmentItem from "../EquipmentItem";
import AppContext from "../../contexts/AppContext";
import characterApi from "../../services/query/endpoints/character";

export type TEquipmentState = {
  itemType: string;
  nftCharacterId: number;
  inMyCharactersPage?: boolean;
};

export interface ISelectEquipmentModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TEquipmentState;
}

export default function SelectEquipmentModal({
  container,
  onCloseHandler,
  propsState: { itemType, nftCharacterId, inMyCharactersPage },
}: ISelectEquipmentModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const { userEquipment } = useAppSelector((state) => state.equipment);
  const { query, currentActivatedIdCharacter } = useAppSelector((state) => state.readToEarn);
  const { data, page, limit, totalPage } = userEquipment;
  const [selectedEquipment, setSelectedEquipment] = useState<number | undefined>();
  const [getUserEquipment, getUserEquipmentResult] = equipmentApi.useLazyGetUserEquipmentQuery();
  const [setEquipment, setEquipmentResult] = equipmentApi.useSetEquipmentMutation();
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const [getCharacterList] = characterApi.useLazyGetCharacterListReadToEarnQuery();
  const [getActiveCharacter] = characterApi.useLazyGetActiveCharacterDetailQuery();
  const listRef = useRef<HTMLDivElement | null>(null);
  const { lang } = useContext(AppContext).state;

  const renderTitle = useCallback(() => {
    switch (itemType) {
      case "0":
        return `${lang["modal/your-hats"]}`;
      case "1":
        return `${lang["modal/your-glasses"]}`;
      case "2":
        return `${lang["modal/your-medicine"]}`;
      case "3":
        return `${lang["modal/your-rings"]}`;
      default:
        return "";
    }
  }, [itemType, lang]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleSelectEquipment = useCallback(
    (id: number) => {
      setSelectedEquipment(selectedEquipment !== id ? id : undefined);
    },
    [selectedEquipment],
  );

  const handleNextEquipment = useCallback(() => {
    dispatch(equipmentActions.handleNextUserEquipments());
  }, [dispatch]);

  const handleSetEquipment = useCallback(() => {
    setEquipment({
      characterNftId: nftCharacterId,
      equipmentNftId: selectedEquipment as number,
    });
  }, [nftCharacterId, selectedEquipment, setEquipment]);

  useEffect(() => {
    return () => {
      dispatch(equipmentActions.setDefaultUserEquipment());
    };
  }, [dispatch, itemType]);

  useEffect(() => {
    getUserEquipment({
      itemType,
      limit,
      page: page,
    });
  }, [getUserEquipment, itemType, page, limit]);

  useEffect(() => {
    if (setEquipmentResult.isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Wield Equipment Successful.",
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
    setEquipmentResult.isSuccess,
    nftCharacterId,
    inMyCharactersPage,
    getCharacterList,
    query,
    getActiveCharacter,
    currentActivatedIdCharacter,
  ]);

  useEffect(() => {
    if (setEquipmentResult.isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [dispatch, setEquipmentResult.isError]);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    const refNode = ref.current;
    return refNode.scrollTop + refNode.clientHeight >= refNode.scrollHeight - 30;
  }, []);

  useEffect(() => {
    const listNode = listRef.current;

    if (!listNode) return;

    const onScroll = () => {
      if (isBottom(listRef) && page < totalPage && !getUserEquipmentResult.isFetching) {
        handleNextEquipment();
      }
    };
    listNode.addEventListener("scroll", onScroll);
    return () => listNode.removeEventListener("scroll", onScroll);
  }, [page, getUserEquipmentResult.isFetching, handleNextEquipment, isBottom, totalPage]);

  return (
    <Protector>
      <Modal
        onCloseHandler={onCloseHandler}
        container={container}
        className="w-[345px] lg:w-[980px] bg-[#F8F8F8]"
      >
        <div className="w-full">
          <div className="text-center text-h4 font-semibold dark:text-white">{renderTitle()}</div>
          <div
            id="container-test"
            className={cn("mt-9 text-base w-full", {
              "!h-full": data.length === 0,
            })}
          >
            {data.length === 0 && (
              <div className="flex flex-col flex-grow justify-center items-center mt-5">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
                  alt=""
                  height="150px"
                  width="150px"
                />
                <div className="text-base text-black/30 mt-2 dark:text-[#898989]">
                  {lang["common/no-items"]}
                </div>
              </div>
            )}
            {data.length > 0 && (
              <>
                <div
                  className={cn(
                    "grid grid-cols-1 lg:grid-cols-3 items-center gap-5 lg:gap-8",
                    "px-4 lg:px-10 h-[450px] overflow-auto lg:scrollbar-thin",
                  )}
                  ref={listRef}
                >
                  {userEquipment.data.map((item, index) => (
                    <EquipmentItem
                      id={`equipment-item-${index}`}
                      key={index}
                      title={item.nft.id.toString()}
                      image={item.nft.imageUrl}
                      level={item.level}
                      bonusAmount={item.bonus}
                      bonusAttribute={itemType}
                      isCheck={selectedEquipment === item.nft.id}
                      handleChecked={() => handleSelectEquipment(item.nft.id)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="mt-9 flex justify-center items-center gap-4 w-full">
            <Button className="outlined-gray w-[122px] h-10" onClick={handleOnClickCancelButton}>
              {lang["button/cancel"]}
            </Button>
            <Button
              className="contained-primary w-[122px] h-10"
              disabled={!selectedEquipment}
              onClick={handleSetEquipment}
            >
              {lang["button/save"]}
            </Button>
          </div>
        </div>
      </Modal>
    </Protector>
  );
}
