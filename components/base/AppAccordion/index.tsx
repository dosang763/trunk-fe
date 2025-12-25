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
  // Open these IDs by default when component mounts or list changes
  defaultOpenIds?: number[];
  // Open and scroll to this ID when provided
  openAndScrollId?: number;
}
const AppAccordion = ({
  list,
  trick = TRICK_ACCORDION.MULTI,
  children,
  onClickItem,
  defaultOpenIds,
  openAndScrollId,
}: AppAccordionProps) => {
  const [itemExpan, setItemExpan] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleExpan = (id: number) => {
    setItemExpan((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return trick === "multi" ? [...prev, id] : [id];
    });
  };

  // Initialize default opened items
  useEffect(() => {
    if (defaultOpenIds && defaultOpenIds.length) {
      setItemExpan(trick === "multi" ? defaultOpenIds : [defaultOpenIds[0]]);
    }
  }, [defaultOpenIds, trick]);

  // Open and scroll to specific item by ID
  useEffect(() => {
    if (!openAndScrollId) return;
    const exists = list.some((i) => i.id === openAndScrollId);
    if (!exists) return;

    setItemExpan((prev) => {
      const next =
        trick === "multi"
          ? Array.from(new Set([...prev, openAndScrollId]))
          : [openAndScrollId];
      return next;
    });

    // Notify expansion for side-effects like markRead
    onClickItem?.(openAndScrollId, true);

    // Scroll into view after DOM updates
    const scroll = () => {
      const el = containerRef.current?.querySelector(
        `[data-accordion-item-id="${openAndScrollId}"]`
      ) as HTMLElement | null;
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    // Use rAF to ensure layout is updated
    requestAnimationFrame(scroll);
  }, [openAndScrollId, list, trick, onClickItem]);

  return (
    <div ref={containerRef} className="flex flex-col items-start gap-2.5">
      {list.map((item) =>
        children ? (
          children(item)
        ) : (
          <AccordionItem
            key={item.id}
            itemId={item.id}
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
  itemId: number;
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
  itemId,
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
          <span className="text-blue text-sm font-bold">
            {t("qa.waiting-reply")}
          </span>
        );
      default:
        return null;
    }
  }, []);
  return (
    <div
      className="w-full border border-secondary/18 rounded-lg dark:border-secondary/18"
      data-accordion-item-id={itemId}
      tabIndex={-1}
    >
      <button
        onClick={() => onToggle(!open)}
        className="w-full flex justify-between items-start md:items-center p-5 md cursor-pointer"
      >
        <div className="flex flex-row items-start md:items-center gap-[30px]">
          <span className="text-primary font-bold text-huge">
            {t("notifications.q")}
          </span>
          <div className="flex flex-col items-start gap-[5px]">
            <span className="font-medium text-base text-primary2 dark:text-primary2 text-left">
              {title}
            </span>

            {time && (
              <span className="text-tiny leading-[130%] font-medium text-secondary/60 dark:text-text-secondary/60">
                {time}
              </span>
            )}
            {isMobile && !open && renderStatus(status)}
          </div>
        </div>

        <span className="flex flex-row items-center gap-[30px]">
          {!isMobile && renderStatus(status)}
          <ChevronDown24Icon
            className={classNames(
              "transition-transform duration-300 rotate-0 dark:text-primary2",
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
          className={classNames("flex items-start gap-[15px]", {
            "flex-col p-5": isMobile,
            "flex-row p-10": !isMobile,
          })}
        >
          <div className="shrink-0 w-10 h-10 bg-blue flex items-center justify-center rounded-full text-huge font-bold text-[#E3F2FD]">
            {t("notifications.a")}
          </div>
          <div className="flex flex-col items-start gap-[5px]">
            <div className="text-base font-medium text-primary2 whitespace-pre-line dark:text-primary2">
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
                className="p-5 md:p-10 flex flex-col md:flex-row items-start gap-[15px] border-t border-dashed border-secondary/18 dark:border-secondary/18"
              >
                <LabelReply40Icon className="shrink-0" />
                <div className="flex flex-col items-start gap-[5px]">
                  <div className="text-base font-medium text-primary2 whitespace-pre-line dark:text-primary2">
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
