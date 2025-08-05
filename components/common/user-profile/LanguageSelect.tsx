"use client";

import Globe1Icon from "@/public/icons/globe-01.svg";
import MenuItem from "./MenuItem";
import useAccessibility from "@/hooks/useAccessibility";

const LanguageSelect = () => {
  const { languageName, setIsExpandQuickPanel, openModalLocale } =
    useAccessibility();

  const onHandleClick = () => {
    setIsExpandQuickPanel();
    openModalLocale();
  };
  return (
    <MenuItem
      title="Language"
      icon={<Globe1Icon className="dark:text-white" />}
      value={languageName}
      onHandleClick={onHandleClick}
    />
  );
};

export default LanguageSelect;
