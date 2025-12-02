import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import AppRadio from "@/components/base/AppRadio";
import { useTranslations } from "next-intl";
import { useState } from "react";

export interface IFilterOption {
  id: number;
  label: string;
  value: string | number | readonly string[];
  name: string;
}

export interface IFilterOptionByModalProps {
  container: HTMLElement;
  propsState?: {
    title: string;
    list: IFilterOption[];
    checked: IFilterOption["value"];
    defaultChecked?: string;
    onConfirmHandler?: (value: IFilterOption["value"]) => void;
    onCloseHandler?: () => void;
  };
}

const FilterOptionByModal = ({
  container,
  propsState,
}: IFilterOptionByModalProps) => {
  const t = useTranslations("common");
  const {
    list,
    title,
    checked,
    defaultChecked,
    onCloseHandler,
    onConfirmHandler,
  } = propsState || {
    list: [],
    title: t("sort-by"),
    checked: "",
    defaultChecked: "",
  };
  const [checkedStash, setCheckedStash] = useState<IFilterOption["value"]>(
    defaultChecked || checked
  );
  return (
    <AppModal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">{title}</h2>
          <div className="mt-[30px] flex flex-col gap-4 mb-[50px]">
            {list.length > 0 && (
              <div className="flex flex-col gap-5">
                {list.map((s, index) => (
                  <AppRadio
                    key={`${s.label}${index}`}
                    name={s.name}
                    value={s.value}
                    checked={checkedStash === s.value}
                    defaultChecked={defaultChecked === s.value}
                    onChange={(e) => setCheckedStash(e.target.value)}
                  >
                    {s.label}
                  </AppRadio>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-row mt-[30px] text-base leading-[22px] font-[600] gap-2.5">
            <AppButton
              onClick={onCloseHandler}
              variant="outlined"
              color="tertiary"
              size="m"
              className="text-[18px] leading-[24px]"
            >
              {t("button.cancel")}
            </AppButton>
            <AppButton
              onClick={onConfirmHandler?.bind(null, checkedStash)}
              variant="contained"
              color="primary"
              size="m"
              className="flex-1 text-[18px] leading-[24px]"
            >
              {t("button.apply")}
            </AppButton>
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default FilterOptionByModal;
