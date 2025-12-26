import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { useRouter } from "next/navigation";

export interface ITab {
  label: string;
  value: string;
  keyI18n?: string;
}
interface AppTabProps {
  tab?: string;
  listTab: ITab[];
  className?: string;
  withLink?: boolean;
  setTab?: React.Dispatch<React.SetStateAction<string>>;
  allowChangeTab?: (tab: string) => boolean;
  customTextHelp?: string;
  customBorderHelp?: string;
  partCurrent?: string;
}
const AppTab = ({
  tab,
  listTab,
  setTab,
  className,
  withLink,
  allowChangeTab,
  customTextHelp,
  customBorderHelp,
  partCurrent,
}: AppTabProps) => {
  const router = useRouter();
  return (
    <div
      className={classNames(
        "flex flex-row justify-between xs:justify-start items-start gap-1 xs:gap-4 md:gap-[60px] border-b border-black/6 dark:border-neutral-gray2/60",
        className
      )}
    >
      {listTab.map((t) =>
        withLink ? (
          <Link
            key={t.value}
            href={`${partCurrent && `/${partCurrent}/`}/${t.value}`}
            onClick={(e) => {
              if (allowChangeTab && !allowChangeTab(t.value)) {
                e.preventDefault();
              } else {
                router.push(`${partCurrent && `/${partCurrent}/`}${t.value}`);
              }
            }}
            className={classNames(
              "min-h-[51px] h-full w-fit pt-2.5 text-[15px] xs:text-base font-medium select-none cursor-pointer -tracking-wide",
              customTextHelp || "text-primary2 dark:text-white",
              "transition-all duration-75 ease-in-out",
              "border-b-[3px] border-transparent",
              {
                [`font-bold! ${
                  customBorderHelp || "border-primary2! dark:border-white!"
                }`]: tab == t.value,
              }
            )}
          >
            {t.label}
          </Link>
        ) : (
          <div
            key={t.value}
            className={classNames(
              "min-h-[51px] h-full w-fit pt-2.5 text-base font-medium select-none cursor-pointer",
              customTextHelp || "text-primary2 dark:text-white",
              "transition-all duration-75 ease-in-out",
              "border-b-[3px] border-black/6 dark:border-neutral-gray8/16",
              {
                [`font-bold! ${
                  customBorderHelp || "border-primary2! dark:border-white!"
                }`]: tab == t.value,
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
