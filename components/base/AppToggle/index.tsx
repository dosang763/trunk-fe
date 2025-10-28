import classNames from "classnames";

// type Size = "s" | "m" | "l";
type Color = "primary" | "secondary" | "tertiary";
interface AppToggleprops {
  className?: string;
  color?: Color;
  checked?: boolean;
  onHandleChange?: (e: boolean) => void;
  disabled?: boolean;
}
const AppToggle = ({
  className,
  color = "primary",
  checked,
  onHandleChange,
  disabled = false,
}: AppToggleprops) => {
  const colorMap = {
    primary: "peer-checked:bg-primary",
    secondary: "peer-checked:bg-secondary",
    tertiary: "peer-checked:bg-secondary/60",
  };
  return (
    <label
      className={classNames(
        "inline-flex items-center",
        disabled ? "opacity-50" : "cursor-pointer",
        className
      )}
    >
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={(e) => onHandleChange?.(e.target.checked)}
        disabled={disabled}
      />
      <div
        className={classNames(
          "relative w-[51px] h-[31px] bg-tertiary/16   dark:bg-tertiary/32",
          "peer-focus:outline-none rounded-full",
          "peer peer-checked:after:translate-x-5 peer-checked:after:border-white after:content-[''] dark:peer-checked:after:border-primary2",
          "after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-[27px] after:w-[27px] dark:after:bg-primary2 dark:after:border-primary2",
          "after:transition-all",
          colorMap[color]
        )}
      ></div>
    </label>
  );
};

export default AppToggle;
