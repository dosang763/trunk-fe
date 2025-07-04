import classNames from "classnames";

interface NoticeSectionProps {
  title?: string;
  description?: string;
  className?: string;
  classNameTitle?: string;
}

const NoticeSection = ({
  title,
  description,
  className,
  classNameTitle,
}: NoticeSectionProps) => {
  return (
    <div
      className={classNames(
        "bg-tertiary/20 h-full rounded-base px-[30px] py-3 flex flex-row items-center gap-5",
        className
      )}
    >
      {title && (
        <div
          className={classNames(
            "text-huge font-bold text-secondary/60",
            classNameTitle
          )}
        >
          {title}
        </div>
      )}
      {description && (
        <div className="text-sm leading-5 text-secondary/60">{description}</div>
      )}
    </div>
  );
};

export default NoticeSection;
