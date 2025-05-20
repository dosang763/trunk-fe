import classNames from "classnames";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useMemo } from "react";
import BadgeCardPanel from "../../../app/components/BadgeCardPanel";
import BadgeDetailPanel from "../../../app/components/BadgeDetailPanel";
import BadgeSimilarPanel from "../../../app/components/BadgeSimilarPanel";
import CharacterCardPanel from "../../../app/components/CharacterCardPanel";
import CharacterDetailPanel from "../../../app/components/CharacterDetailPanel";
import CharacterHistoryPanel from "../../../app/components/CharacterHistoryPanel";
import EquipmentCardPanel from "../../../app/components/EquipmentCardPanel";
import EquipmentDetailPanel from "../../../app/components/EquipmentDetailPanel";
import EquipmentSimilarPanel from "../../../app/components/EquipmentSimilarPanel";
import NotFoundData from "../../../app/components/NotFoundData";
import { ArrowLeftIcon } from "../../../app/components/icons/ArrowLeftIcon";
import DefaultLayout from "../../../app/components/layouts/DefaultLayout";
import { MENU_CODE, ROUTER } from "../../../app/constants/route";
import { badgeActions } from "../../../app/features/marketplace/badgeSlice";
import { characterActions } from "../../../app/features/marketplace/characterSlice";
import { equipmentActions } from "../../../app/features/marketplace/equipmentSlice";
import { useAppDispatch, useAppSelector } from "../../../app/hooks/common";
import nftsApi from "../../../app/services/query/endpoints/nfts";
import { useWindowResizeMobile } from "../../../app/hooks/useWindowResizeMobile";
import BulletListIcon from "../../../app/components/icons/BulletListIcon";
import { Button } from "../../../app/components/bases/Button";
import AppContext from "../../../app/contexts/AppContext";
import { collectionActions } from "../../../app/features/profile/collectionSlice";
import { PREVIOUS_PAGE_KEY } from "../../../app/features/route/routeSlice";

const CharacterDetails = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { id, nftType, page } = router.query;
  const [getCharacter, getCharacterResult] = nftsApi.useLazyGetOneCharacterQuery();
  const [getEquipment, getEquipmentResult] = nftsApi.useLazyGetOneEquipmentQuery();
  const [getBadge, getBadgeResult] = nftsApi.useLazyGetOneBadgeQuery();

  const { timeStampAction } = useAppSelector((state) => state.nft);

  const { characterDetail } = useAppSelector((state) => state.character);
  const { equipmentDetail } = useAppSelector((state) => state.equipment);
  const { badgeDetail } = useAppSelector((state) => state.badge);

  const { lang } = useContext(AppContext).state;
  const [isMobile] = useWindowResizeMobile(1024);

  const nftNotExist = useMemo(() => {
    if (getCharacterResult.isError) return true;
    if (getEquipmentResult.isError) return true;
    if (getBadgeResult.isError) return true;
    return false;
  }, [getBadgeResult.isError, getCharacterResult.isError, getEquipmentResult.isError]);

  const isFetching = useMemo(() => {
    if (getCharacterResult.isFetching) return true;
    if (getEquipmentResult.isFetching) return true;
    if (getBadgeResult.isFetching) return true;
    return false;
  }, [getBadgeResult.isFetching, getCharacterResult.isFetching, getEquipmentResult.isFetching]);

  const renderComponentPage = useCallback(() => {
    switch (nftType) {
      case "character":
        return (
          <>
            <CharacterCardPanel className="mt-[130px] lg:mt-0 w-full lg:w-[55%] lg:max-w-[560px] md:!px-0" />
            <div className="w-full mt-[5px] lg:mt-0 lg:w-[65%] lg:max-w-[560px] lg:ml-[30px]">
              <CharacterDetailPanel className="mt-3 lg:mt-0" />
              <CharacterHistoryPanel
                className="mt-3"
                nft={characterDetail.nft}
                user={characterDetail.user}
              />
            </div>
          </>
        );
      case "badge":
        return (
          <>
            <BadgeCardPanel className="mt-[130px] lg:mt-0 w-full lg:w-[55%] lg:max-w-[560px] md:!px-0" />
            <div className="w-full mt-[5px] lg:mt-0 lg:w-[65%] lg:max-w-[560px] lg:ml-[30px]">
              <BadgeDetailPanel className="mt-3 lg:mt-0" />
              <CharacterHistoryPanel
                className="mt-3"
                nft={badgeDetail.nft}
                user={badgeDetail.user}
              />
              {page === MENU_CODE.MARKETPLACE && <BadgeSimilarPanel className="mt-2" />}
            </div>
          </>
        );
      case "equipment":
        return (
          <>
            <EquipmentCardPanel className="mt-[130px] lg:mt-0 w-full lg:w-[55%] lg:max-w-[560px] md:!px-0" />
            <div className="w-full mt-[5px] lg:mt-0 lg:w-[65%] lg:max-w-[560px] lg:ml-[30px]">
              <EquipmentDetailPanel className="mt-3 lg:mt-0" />
              <CharacterHistoryPanel
                className="mt-3"
                nft={equipmentDetail.nft}
                user={equipmentDetail.user}
              />
              {page === MENU_CODE.MARKETPLACE && <EquipmentSimilarPanel className="mt-2" />}
            </div>
          </>
        );
      default:
        return null;
    }
  }, [nftType, characterDetail, equipmentDetail, badgeDetail, page]);

  const handleClickBackBtn = useCallback(() => {
    const previousPage = localStorage.getItem(PREVIOUS_PAGE_KEY);
    if (previousPage) {
      router.push(previousPage);
      return;
    }
    if (`/${router.query.page}` === ROUTER.MARKETPLACE) {
      router.push(ROUTER.MARKETPLACE);
    } else {
      dispatch(collectionActions.resetCollectionState());
      router.push(ROUTER.MY_COLLECTION);
    }
  }, [router, dispatch]);

  useEffect(() => {
    if (!id) return;
    switch (nftType) {
      case "character":
        getCharacter({
          nftId: id as string,
          type: page === MENU_CODE.MARKETPLACE ? "market_place" : "collection",
        });
        break;
      case "badge":
        getBadge(id as string);
        break;
      case "equipment":
        getEquipment(id as string);
        break;
      default:
        break;
    }
  }, [getCharacter, getEquipment, getBadge, id, nftType, timeStampAction, page]);

  useEffect(() => {
    return () => {
      switch (nftType) {
        case "character":
          dispatch(characterActions.setDefaultCharacterDetail());
          break;
        case "badge":
          dispatch(badgeActions.setDefaultBadgeDetail());
          break;
        case "equipment":
          dispatch(equipmentActions.setDefaultEquipmentDetail());
          break;
        default:
          break;
      }
    };
  }, [dispatch, nftType]);

  const renderBody = useCallback(() => {
    if (isFetching) {
      return (
        <div className="flex flex-col flex-grow justify-center items-center mt-6">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      );
    }

    if (nftNotExist) {
      return <NotFoundData title="The NFT does not exist" pageType={MENU_CODE.MARKETPLACE} />;
    }

    return (
      <>
        {isMobile ? (
          <div className="flex justify-between px-[20px]">
            <div className="text-[18px] dark:text-white font-[600] leading-[25px] capitalize">
              {`My ${nftType}`}
            </div>

            <div
              className="flex gap-[5px] cursor-pointer items-center"
              onClick={handleClickBackBtn}
            >
              <BulletListIcon className="h-6 w-6 dark:fill-white" />
              <Button className="text-[14px] dark:text-white !leading-[25px] font-[600] !p-0">
                {lang["rte/character-list"]}
              </Button>
            </div>
          </div>
        ) : (
          <div
            className={classNames(
              "rounded-lg border-black/10 border dark:border-[#4E5156] mx-4 xl:mx-0 lg:!mr-[12px]",
              "w-10 h-10 flex items-center justify-center",
              "cursor-pointer",
              "xl:left-[100px]",
            )}
            onClick={handleClickBackBtn}
          >
            <ArrowLeftIcon className="w-4 h-4 fill-black dark:fill-[#B7B9BA]" />
          </div>
        )}
        {renderComponentPage()}
      </>
    );
  }, [handleClickBackBtn, isFetching, nftNotExist, renderComponentPage, isMobile, nftType, lang]);

  return (
    <DefaultLayout description="Market place" bHeaderAlwaysOnTop>
      <div
        className={classNames(
          "flex flex-col relative py-5 min-h-[calc(100vh_-_60px)]",
          "lg:flex-row xl:py-[50px] xl:px-[170px] justify-center",
        )}
      >
        <div className="lg:w-[1200px] lg:min-w-[1200px] flex flex-col lg:flex-row">
          {renderBody()}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default CharacterDetails;
