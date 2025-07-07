import classNames from "classnames";

type Size = "s" | "m" | "l";
type Color = "primary" | "secondary" | "tertiary";
interface AppToggleprops {
  className?: string;
  color?: Color;
}
const AppToggle = ({ className, color = "primary" }: AppToggleprops) => {
  const colorMap = {
    primary: "peer-checked:bg-primary",
    secondary: "peer-checked:bg-secondary",
    tertiary: "peer-checked:bg-secondary/60",
  };
  return (
    <label
      className={classNames(
        "inline-flex items-center cursor-pointer",
        className
      )}
    >
      <input type="checkbox" className="sr-only peer" />
      <div
        className={classNames(
          "relative w-[51px] h-[31px] bg-gray-200",
          "peer-focus:outline-none rounded-full",
          "peer peer-checked:after:translate-x-5 peer-checked:after:border-white after:content-['']",
          "after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-[27px] after:w-[27px]",
          "after:transition-all",
          colorMap[color]
        )}
      ></div>
    </label>
  );
};

export default AppToggle;
