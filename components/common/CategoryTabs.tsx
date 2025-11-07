"use client";
import { useEffect, useState } from "react";
import AppButton from "../base/AppButton";

export interface ICategoryTab {
  id: number;
  label: string;
  dot?: boolean;
}
interface CategoryTabsProps {
  listTab: ICategoryTab[];
  tabSelected?: number;
  onTabChange?: (tab: number) => void;
}
const CategoryTabs = ({
  listTab,
  tabSelected,
  onTabChange,
}: CategoryTabsProps) => {
  const [tab, setTab] = useState(tabSelected);
  // Sync internal state when parent changes selected tab
  useEffect(() => {
    if (typeof tabSelected !== "undefined") {
      setTab(tabSelected);
    }
  }, [tabSelected]);
  if (listTab.length === 0) return null;
  return (
    <div className="flex flex-row flex-wrap items-center gap-2.5">
      {listTab.map((item) => (
        <AppButton
          key={item.id}
          size="s"
          variant={tab === item.id ? "contained" : "outlinedFAQ"}
          color={tab === item.id ? "primary" : "tertiary"}
          onClick={() => {
            setTab(item.id);
            onTabChange?.(item.id);
          }}
          className="relative"
        >
          {item.label}
          {!!item?.dot && (
            <span className="absolute -top-2.5 -right-2.5 w-5 h-5 bg-primary rounded-full text-white! font-extrabold text-tiny flex justify-center items-center">
              N
            </span>
          )}
        </AppButton>
      ))}
    </div>
  );
};

export default CategoryTabs;
