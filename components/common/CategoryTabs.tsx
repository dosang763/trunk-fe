"use client";
import { useState } from "react";
import AppButton from "../base/AppButton";

export interface ICategoryTab {
  id: number;
  label: string;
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
  if (listTab.length === 0) return null;
  return (
    <div className="flex flex-row items-center gap-2.5">
      {listTab.map((item) => (
        <AppButton
          key={item.id}
          size="s"
          variant={tab === item.id ? "contained" : "outlined"}
          color={tab === item.id ? "primary" : "tertiary"}
          onClick={() => {
            setTab(item.id);
            onTabChange?.(item.id);
          }}
        >
          {item.label}
        </AppButton>
      ))}
    </div>
  );
};

export default CategoryTabs;
