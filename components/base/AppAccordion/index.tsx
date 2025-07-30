import ChevronDown24Icon from "@/public/icons/chevron-down24.svg";

import { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { TRICK_ACCORDION } from "@/constants/enum";

interface AppAccordionProps {
  trick?: TRICK_ACCORDION;
  list: { id: number; title: string; content: string }[];
}
const AppAccordion = ({
  list,
  trick = TRICK_ACCORDION.SINGLE,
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
      {list.map((item) => (
        <AccordionItem
          key={item.id}
          title={item.title}
          content={item.content}
          open={
            trick === "multi"
              ? itemExpan.includes(item.id)
              : itemExpan[0] === item.id
          }
          onToggle={() => handleExpan(item.id)}
        />
      ))}
    </div>
  );
};

export default AppAccordion;

interface AccordionItemProps {
  title?: string;
  content?: string;
  open: boolean;
  onToggle: () => void;
}
const AccordionItem = ({
  open,
  title = "Title",
  content = "Content",
  onToggle,
}: AccordionItemProps) => {
  const [height, setHeight] = useState("0px");
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      if (open) {
        setHeight(`${contentRef.current.scrollHeight}px`);
      } else {
        setHeight("0px");
      }
    }
  }, [open, contentRef]);
  return (
    <div className="w-full border border-secondary/18 rounded-lg">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center p-5 cursor-pointer"
      >
        <div className="flex flex-row items-center gap-[30px]">
          <span className="text-primary font-bold text-huge">Q</span>
          <span className="font-medium text-base text-primary2">{title}</span>
        </div>
        <ChevronDown24Icon
          className={classNames(
            "transition-transform duration-300 rotate-0",
            `${open ? "rotate-180" : ""}`
          )}
        />
      </button>
      <div
        id="content-1"
        ref={contentRef}
        style={{
          maxHeight: height,
        }}
        className={classNames(
          "overflow-hidden transition-all duration-300 ease-in-out"
        )}
      >
        <div className="p-10 flex flex-row items-start gap-[15px] bg-tertiary/8">
          <div className="shrink-0 w-10 h-10 bg-blue flex items-center justify-center rounded-full text-huge font-bold text-[#E3F2FD]">
            A
          </div>
          <div className="text-base font-medium text-secondary/60 whitespace-pre-line">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};
