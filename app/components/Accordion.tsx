import React, { useCallback, useEffect, useRef, useState } from "react";
import cn from "classnames";
import { Button } from "./bases/Button";
import { ItemQA, TDataTermOfService } from "../classes/Resource";
import moment from "moment";
import classNames from "classnames";
import BackToTop from "./icons/BackToTop";
import { capitalFirstLetter } from "./ComicsComponent";

interface Props<T> extends React.BaseHTMLAttributes<HTMLDivElement> {
  title: string;
  isButtonUpdate: boolean;
  onUpdateBtnClickedHandler?: React.MouseEventHandler<HTMLElement>;
  additionalActionNode?: React.ReactNode;
  additionalActiontTitleNode?: React.ReactNode;
  expand?: boolean;
  disableSubmit?: boolean;
  isRolling?: boolean;
  rightNode?: React.ReactNode;
  idNode?: string;
  itemDetail?: T;
  handleClickRowAccordion?: (itemDetail: T) => void;
  isShowDate?: boolean;
  isShowStatus?: boolean;
  description?: React.ReactNode;
}

function Accordion<T extends ItemQA | TDataTermOfService>({
  expand = false,
  title,
  isButtonUpdate,
  additionalActionNode,
  itemDetail,
  onUpdateBtnClickedHandler,
  disableSubmit = false,
  children,
  isRolling = true,
  rightNode,
  isShowDate = true,
  isShowStatus = true,
  handleClickRowAccordion,
}: Props<T>) {
  const [bIsOpen, setbIsOpen] = useState<boolean>(expand);
  const rfConfigurationSection = useRef<HTMLElement>(null);

  const onExpansionToggleClicked = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      setbIsOpen((state) => !state);
      handleClickRowAccordion &&
        bIsOpen === false &&
        itemDetail &&
        handleClickRowAccordion(itemDetail);
    },
    [bIsOpen, handleClickRowAccordion, itemDetail],
  );

  const handleOnUpdateBtnClicked = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      onUpdateBtnClickedHandler && onUpdateBtnClickedHandler(e);
    },
    [onUpdateBtnClickedHandler],
  );

  useEffect(() => {
    if (!bIsOpen || !window || !rfConfigurationSection.current) return;
    const getYpositionFromElementToMarginTop =
      rfConfigurationSection.current?.getBoundingClientRect().top - 100;
    window.scrollBy({ top: getYpositionFromElementToMarginTop, behavior: "smooth" });
  }, [bIsOpen]);

  return (
    <>
      <section
        ref={rfConfigurationSection}
        className={cn(
          "flex flex-col py-[20px] px-[14px] items-stretch w-full border-b dark:border-b-[#393939] border-b-[#e6e6e6] cursor-pointer",
          {
            "!border-opacity-0": bIsOpen,
          },
        )}
        onClick={onExpansionToggleClicked}
      >
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center cursor-pointer lg:gap-[30px]">
          <div className="w-full">
            <div
              className={cn(
                "dark:text-[#ffffff] text-[#000000] font-normal text-[16px] leading-[22px] select-none",
                {
                  "!font-bold": bIsOpen,
                },
              )}
            >
              {title}
            </div>

            {isShowDate && (
              <div className="font-normal text-[#000000]/[50%] dark:text-[#FFFFFF]/[50%] text-[12px] pt-[4px]">
                {itemDetail?.createdAt &&
                  moment(itemDetail.createdAt).format("MMMM DD, YYYY, HH:mm")}
              </div>
            )}

            {isShowStatus && (
              <div
                className={classNames(
                  "font-semibold text-[16px] leading-[22px] text-[#F93A3F] lg:hidden block text-right pt-[8px]",
                  {
                    "!text-[#00A0F2]": itemDetail?.status === "pending",
                  },
                )}
              >
                {itemDetail?.status && capitalFirstLetter(itemDetail.status)}
              </div>
            )}
          </div>

          <div className="flex flex-row justify-end items-center gap-2">
            {bIsOpen && (
              <>
                {additionalActionNode}
                {isButtonUpdate && (
                  <Button
                    onClick={handleOnUpdateBtnClicked}
                    className="btn btn-primary btn-md"
                    disabled={disableSubmit}
                  >
                    Update
                  </Button>
                )}
              </>
            )}
            <div
              className={cn("transition-transform duration-300 rotate-0", {
                "rotate-[180deg]": bIsOpen && isRolling,
              })}
              onClick={onExpansionToggleClicked}
            >
              {rightNode}
            </div>
          </div>
        </div>
      </section>
      <div
        className={cn("transition-all ease-out duration-300 hidden scrollbar-none", {
          "!block": bIsOpen,
        })}
      >
        {children}
      </div>

      <div className="lg:hidden">
        <div
          className={cn("hidden", {
            "!block": bIsOpen,
          })}
        >
          <div
            className={cn(
              "flex items-center justify-end py-[17px] px-[12px] border-t border-b dark:border-[#393939] gap-[18px]",
            )}
            onClick={onExpansionToggleClicked}
          >
            <div className="dark:text-[#FFFFFF]">Return to top</div>
            <div>
              <BackToTop className="w-[24px] h-[24px] fill-dark dark:fill-white" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Accordion;
