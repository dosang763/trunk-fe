import classNames from "classnames";
import { NextPage } from "next";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useMemo } from "react";
import EarningProfile from "../app/components/EarningProfile";
import DefaultLayout from "../app/components/layouts/DefaultLayout";
import Protector from "../app/components/layouts/Protector";
import NotFoundData from "../app/components/NotFoundData";
import ReadToEarnCharacter from "../app/components/ReadToEarnCharacter";
import { MENU_CODE, ROUTER } from "../app/constants/route";
import AppContext from "../app/contexts/AppContext";
import { readToEarnActions } from "../app/features/readToEarn/readToEarnSlice";
import { useAuthentication } from "../app/hooks/authentication";
import { useAppDispatch, useAppSelector } from "../app/hooks/common";
import { useWindowResizeMobile } from "../app/hooks/useWindowResizeMobile";
import characterApi from "../app/services/query/endpoints/character";
import r2eApi from "../app/services/query/endpoints/r2e";

const ReadToEarn: NextPage = () => {
  const {
    activeCharacterDetail,
    earningProfile,
    characterList,
    indexImg,
    isFetchingCharacterList,
    isFetching: { isBeingActive, isGettingActive },
  } = useAppSelector((state) => state.readToEarn);
  const { myProfile } = useAppSelector((state) => state.profile);
  const { userProfile } = myProfile;
  const bAuthenticated = useAuthentication(false);
  const dispatch = useAppDispatch();
  const [getProfile, getProfileResult] = r2eApi.useLazyGetEarningProfileQuery();
  const [getActiveCharacter] = characterApi.useLazyGetActiveCharacterDetailQuery({});
  const [activeCharacter] = characterApi.useActiveCharacterMutation();
  const router = useRouter();
  const { menuStatus } = useAppSelector((state) => state.menuStatus);

  const { lang } = useContext(AppContext).state;

  const [isMobile] = useWindowResizeMobile(1024);

  const isFetchingData = useMemo(() => {
    return isBeingActive;
  }, [isBeingActive]);

  useEffect(() => {
    if (menuStatus.length > 0) {
      const check = menuStatus.find(
        (item: any) => item.key === MENU_CODE.MY_CHARACTERS && item.status
      );
      if (!check) {
        router.push("/");
        return;
      }
    }
  }, [menuStatus]);

  useEffect(() => {
    if (bAuthenticated) {
      bAuthenticated && getProfile(undefined);
      bAuthenticated && getActiveCharacter(undefined);
    } else {
      dispatch(readToEarnActions.resetCharacterList());
    }
  }, [bAuthenticated, dispatch, getActiveCharacter, getProfile]);

  useEffect(() => {
    return () => {
      dispatch(readToEarnActions.resetCharacterList());
    };
  }, [dispatch]);

  const onClickedToEnjoyAndEarnButton = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>, type: "mobile" | "desktop") => {
      console.log("type-", type);
      e.stopPropagation();
      if (characterList[indexImg].id) {
        await activeCharacter(characterList[indexImg].id);
        dispatch(readToEarnActions.resetCharacterList());
        await getActiveCharacter({});
      }
      router.push(ROUTER.WEBTOON);
    },
    [activeCharacter, characterList, dispatch, getActiveCharacter, indexImg, userProfile]
  );
  const renderContent = useCallback(() => {
    if (getProfileResult.isFetching || !earningProfile || isFetchingData) {
      return (
        <div className="flex flex-col flex-grow justify-center items-center h-full mt-10 lg:mt-0">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      );
    }

    return (
      <>
        {!isMobile ? (
          <div
            className={classNames(
              "flex flex-col items-stretch py-10 px-5 2xl:px-36 space-y-12 min-h-full",
              "lg:items-stretch lg:flex-col lg:space-x-6 lg:space-y-0 xl:items-center"
            )}
          >
            {characterList.length > 0 ? (
              <ReadToEarnCharacter
                onClickedToEnjoyAndEarnButton={(
                  e: React.MouseEvent<HTMLButtonElement>,
                  type: "mobile" | "desktop"
                ) => onClickedToEnjoyAndEarnButton(e, type)}
              />
            ) : (
              <>
                {!characterList.length &&
                  !activeCharacterDetail &&
                  !isFetchingCharacterList &&
                  !isGettingActive ? (
                  <NotFoundData
                    title="There is no Character in Your collection."
                    description={
                      <>
                        <div className="hidden lg:block">
                          {lang["rte/buy-your-1"]} <br /> {lang["rte/buy-your-2"]}
                        </div>
                        <div className="lg:hidden">{lang["rte/buy-your-own-char"]}</div>
                      </>
                    }
                    pageType={MENU_CODE.MARKETPLACE}
                  />
                ) : (
                  <div className="flex flex-col flex-grow justify-center items-center h-full mt-10 lg:mt-0">
                    <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
                  </div>
                )}
              </>
            )}
            {characterList.length > 0 && (
              <div className="!mt-[20px] !mx-0 lg:w-[1200px]">
                <EarningProfile />
              </div>
            )}
          </div>
        ) : (
          <div className={classNames("flex flex-col items-stretch space-y-5 min-h-full")}>
            {characterList.length > 0 ? (
              <ReadToEarnCharacter
                onClickedToEnjoyAndEarnButton={(
                  e: React.MouseEvent<HTMLButtonElement>,
                  type: "mobile" | "desktop"
                ) => onClickedToEnjoyAndEarnButton(e, type)}
                className="!rounded-none"
              />
            ) : (
              <>
                {!characterList.length &&
                  !activeCharacterDetail &&
                  !isFetchingCharacterList &&
                  !isGettingActive ? (
                  <NotFoundData
                    title="You have no available characters."
                    description={
                      <>
                        <div className="hidden lg:block">
                          {lang["rte/buy-your-1"]} <br /> {lang["rte/buy-your-2"]}
                        </div>
                        <div className="lg:hidden">{lang["rte/buy-your-own-char"]}</div>
                      </>
                    }
                    pageType={MENU_CODE.MARKETPLACE}
                  />
                ) : (
                  <div className="flex flex-col flex-grow justify-center items-center h-full mt-10 lg:mt-0">
                    <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
                  </div>
                )}
              </>
            )}
            {characterList.length > 0 && <EarningProfile />}
          </div>
        )}
      </>
    );
  }, [
    isMobile,
    getProfileResult.isFetching,
    earningProfile,
    isFetchingData,
    lang,
    onClickedToEnjoyAndEarnButton,
    characterList.length,
    activeCharacterDetail,
    isFetchingCharacterList,
    isGettingActive,
  ]);

  return (
    <Protector>
      <DefaultLayout title="My Characters" description="My Characters" bHeaderAlwaysOnTop>
        {renderContent()}
      </DefaultLayout>
    </Protector>
  );
};

export default ReadToEarn;
