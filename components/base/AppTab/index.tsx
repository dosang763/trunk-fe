import classNames from "classnames";

export interface ITab {
  label: string;
  value: string;
}
interface AppTabProps {
  tab?: string;
  listTab: ITab[];
  setTab?: React.Dispatch<React.SetStateAction<string>>;
  className?: string;
}
const AppTab = ({ tab, listTab, setTab, className }: AppTabProps) => {
  return (
    <div
      className={classNames(
        "flex flex-col xs:flex-row justify-start items-start gap-4 md:gap-[60px] border-b border-black/6",
        className
      )}
    >
      {listTab.map((t) => (
        <div
          key={t.value}
          className={classNames(
            "min-h-[51px] h-full w-fit pt-2.5 text-base font-medium text-primary2 select-none cursor-pointer",
            "transition-all duration-75 ease-in-out",
            "border-b-[3px] border-transparent",
            {
              "font-bold! border-primary2!": tab === t.value,
            }
          )}
          onClick={() => setTab?.(t.value)}
        >
          {t.label}
        </div>
      ))}
    </div>
  );
};

export default AppTab;
