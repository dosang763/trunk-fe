import React, { useCallback, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../hooks/common";
import FilterMarket from "./FilterMarket";
import BadgeList from "./BadgeList";
import CharacterList from "./CharacterList";
import EquipmentList from "./EquipmentList";
import { badgeActions } from "../features/marketplace/badgeSlice";
import { characterActions } from "../features/marketplace/characterSlice";
import { sidebarFilterActions } from "../features/sidebarFilter/sidebarFilterSlice";
import { equipmentActions } from "../features/marketplace/equipmentSlice";
import dynamic from "next/dynamic";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import classNames from "classnames";
import { PREVIOUS_PAGE_KEY } from "../features/route/routeSlice";

const DynamicSidebar = dynamic(() => import("../components/commons/Sidebar"));

const MarketPlace = () => {
  const dispatch = useAppDispatch();
  const { filter } = useAppSelector((state) => state.marketplace);
  const accessibilityState = useAppSelector((state) => state.accessibility);

  const [isMobile] = useWindowResizeMobile(1024);

  useEffect(() => {
    if (filter.item !== "badge") {
      dispatch(sidebarFilterActions.handleClearFilterBadge());
      dispatch(badgeActions.setDefaultState());
    }
    if (filter.item !== "character") {
      dispatch(sidebarFilterActions.handleClearFilter());
      dispatch(characterActions.setDefaultState());
    }
    if (filter.item !== "equipment") {
      dispatch(sidebarFilterActions.handleClearFilterEquipment());
      dispatch(equipmentActions.setDefaultState());
    }
  }, [filter.item, dispatch]);

  useEffect(() => {
    localStorage.removeItem(PREVIOUS_PAGE_KEY);
    return () => {
      dispatch(badgeActions.setDefaultState());
      dispatch(characterActions.setDefaultState());
      dispatch(equipmentActions.setDefaultState());
    };
  }, [dispatch]);

  const renderFilterItem = useCallback(() => {
    if (filter.item === "character") return <CharacterList />;
    if (filter.item === "equipment") return <EquipmentList />;
    return <BadgeList />;
  }, [filter.item]);

  return (
    <div className="relative">
      <FilterMarket />
      <div
        className={classNames(
          "flex pb-[30px] px-5 xl:pr-[137px] xl:pl-[127px] lg:px-[32px] xl:mt-[30px] xl:px-[90px] sm:px-[20px] ",
          accessibilityState.bSidebarOn && "lg:gap-[35px]",
        )}
      >
        {!isMobile && <DynamicSidebar />}
        <div className="flex flex-col min-h-[calc(100vh_-_160px)] flex-1">{renderFilterItem()}</div>
      </div>
    </div>
  );
};

export default MarketPlace;
