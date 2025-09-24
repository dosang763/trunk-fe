"use client";

import LabelReply40Icon from "@/public/icons/label-reply40.svg";
import ChevronDown24Icon from "@/public/icons/chevron-down24.svg";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { QAA_STATUS, TRICK_ACCORDION } from "@/constants/enum";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

export interface IReply {
  id: number;
  content: string;
  attachments: string[];
}
export interface IAccordionItem {
  id: number;
  title: string;
  content: React.ReactNode;
  status?: QAA_STATUS;
  time?: string;
  replies?: IReply[];
  files?: string[];
}
interface AppAccordionProps {
  trick?: TRICK_ACCORDION;
  list: IAccordionItem[];
  children?: (item: IAccordionItem) => React.ReactNode;
  onClickItem?: (id: number, expanded?: boolean) => void;
}
const AppAccordion = ({
  list,
  trick = TRICK_ACCORDION.MULTI,
  children,
  onClickItem,
}: AppAccordionProps) => {
  const [itemExpan, setItemExpan] = useState<number[]>([]);

  const handleExpan = (id: number) => {
    setItemExpan((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return trick === "multi" ? [...prev, id] : [id];
    });
  };

  return (
    <div className="flex flex-col items-start gap-2.5">
      {list.map((item) =>
        children ? (
          children(item)
        ) : (
          <AccordionItem
            key={item.id}
            title={item.title}
            content={item.content}
            status={item.status}
            time={item.time}
            replies={item.replies}
            files={item.files}
            open={
              trick === "multi"
                ? itemExpan.includes(item.id)
                : itemExpan[0] === item.id
            }
            onToggle={(open) => {
              handleExpan(item.id);
              onClickItem?.(item.id, open);
            }}
          />
        )
      )}
    </div>
  );
};

export default AppAccordion;

interface AccordionItemProps {
  title?: string;
  time?: string;
  content?: React.ReactNode;
  open: boolean;
  status?: QAA_STATUS;
  replies?: IReply[];
  files?: string[];
  onToggle: (open: boolean) => void;
}
const AccordionItem = ({
  open,
  time,
  title = "Title",
  content = "Content",
  status,
  replies,
  files,
  onToggle,
}: AccordionItemProps) => {
  const [height, setHeight] = useState("0px");
  const contentRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(768);
  useEffect(() => {
    if (contentRef.current) {
      if (open) {
        setHeight(`${contentRef.current.scrollHeight}px`);
      } else {
        setHeight("0px");
      }
    }
  }, [open, contentRef]);

  const renderStatus = useCallback((status?: QAA_STATUS) => {
    switch (status) {
      case QAA_STATUS.COMPLETE:
        return (
          <span className="text-primary text-sm font-bold">
            {t("qa.completion")}
          </span>
        );
      case QAA_STATUS.WAITING:
        return (
          <span className="text-blue text-sm font-bold">{t("qa.waiting")}</span>
        );
      default:
        return null;
    }
  }, []);
  return (
    <div className="w-full border border-secondary/18 rounded-lg dark:border-neutral-gray8/16">
      <button
        onClick={() => onToggle(!open)}
        className="w-full flex justify-between items-center p-5 cursor-pointer"
      >
        <div className="flex flex-row items-center gap-[30px]">
          <span className="text-primary font-bold text-huge">
            {t("notifications.q")}
          </span>
          <div className="flex flex-col items-start gap-[5px]">
            <span className="font-medium text-base text-primary2 dark:text-white">
              {title}
            </span>

            {time && (
              <span className="text-tiny leading-[130%] font-medium text-secondary/60 dark:text-neutral-gray8/60">
                {time}
              </span>
            )}
          </div>
        </div>
        <span className="flex flex-row items-center gap-[30px]">
          {renderStatus(status)}
          <ChevronDown24Icon
            className={classNames(
              "transition-transform duration-300 rotate-0 dark:text-white",
              `${open ? "rotate-180" : ""}`
            )}
          />
        </span>
      </button>
      <div
        id="content-1"
        ref={contentRef}
        style={{
          maxHeight: height,
        }}
        className={classNames(
          "overflow-hidden transition-all duration-300 ease-in-out bg-tertiary/8"
        )}
      >
        <div
          className={classNames("p-5 flex items-start gap-[15px]", {
            "flex-col": isMobile,
            "flex-row": !isMobile,
          })}
        >
          <div className="shrink-0 w-10 h-10 bg-blue flex items-center justify-center rounded-full text-huge font-bold text-[#E3F2FD]">
            {t("notifications.a")}
          </div>
          <div className="flex flex-col items-start gap-[5px]">
            <div className="text-base font-medium text-secondary/60 whitespace-pre-line dark:text-neutral-gray8/60">
              {content}
            </div>
            {files && files.length > 0 && (
              <div className="flex flex-row items-center gap-[10px]">
                {files.map((file) => (
                  <Image
                    key={file}
                    src={file}
                    alt="file"
                    className="w-[50px] h-[50px]"
                    width={50}
                    height={50}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        {replies && replies.length ? (
          <>
            {replies.map((item) => (
              <div
                key={item.id}
                className="p-10 flex flex-row items-start gap-[15px] border-t border-dashed border-secondary/18 dark:border-neutral-gray8/30"
              >
                <LabelReply40Icon className="shrink-0" />
                <div className="flex flex-col items-start gap-[5px]">
                  <div className="text-base font-medium text-secondary/60 whitespace-pre-line dark:text-neutral-gray8/60">
                    {item.content}
                  </div>
                  {item.attachments && item.attachments.length > 0 && (
                    <div className="flex flex-row items-center gap-[10px]">
                      {item.attachments.map((attachment) => (
                        <Image
                          key={attachment}
                          src={attachment}
                          alt="attachment"
                          className="w-[50px] h-[50px]"
                          width={50}
                          height={50}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </>
        ) : null}
      </div>
    </div>
  );
};
