import classNames from "classnames";
import { Link } from "@/i18n/routing";

export interface ITab {
  label: string;
  value: string;
}
interface AppTabProps {
  tab?: string;
  listTab: ITab[];
  className?: string;
  withLink?: boolean;
  setTab?: React.Dispatch<React.SetStateAction<string>>;
  allowChangeTab?: (tab: string) => boolean;
}
const AppTab = ({
  tab,
  listTab,
  setTab,
  className,
  withLink,
  allowChangeTab,
}: AppTabProps) => {
  return (
    <div
      className={classNames(
        "flex flex-row justify-between xs:justify-start items-start gap-1 xs:gap-4 md:gap-[60px] border-b border-black/6 dark:border-neutral-gray8/16",
        className
      )}
    >
      {listTab.map((t) =>
        withLink ? (
          <Link
            key={t.value}
            href={`?tab=${t.value}`}
            onClick={(e) => {
              if (allowChangeTab && !allowChangeTab(t.value)) {
                e.preventDefault();
              } else {
                setTab?.(t.value);
              }
            }}
            className={classNames(
              "min-h-[51px] h-full w-fit pt-2.5 text-[15px] xs:text-base font-medium text-primary2 select-none cursor-pointer -tracking-wide dark:text-primary2",
              "transition-all duration-75 ease-in-out",
              "border-b-[3px] border-transparent",
              {
                "font-bold! border-primary2! dark:border-primary2!":
                  tab == t.value,
              }
            )}
          >
            {t.label}
          </Link>
        ) : (
          <div
            key={t.value}
            className={classNames(
              "min-h-[51px] h-full w-fit pt-2.5 text-base font-medium text-primary2 select-none cursor-pointer dark:text-white",
              "transition-all duration-75 ease-in-out",
              "border-b-[3px] border-black/6 dark:border-neutral-gray8/16",
              {
                "font-bold! border-primary2! dark:border-white!":
                  tab == t.value,
              }
            )}
            onClick={() => setTab?.(t.value)}
          >
            {t.label}
          </div>
        )
      )}
    </div>
  );
};

export default AppTab;
