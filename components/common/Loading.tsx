import classNames from "classnames";

type LoadingProps = {
  className?: string;
};
const Loading = ({ className }: LoadingProps) => {
  return (
    <div
      className={classNames(
        "flex flex-col flex-grow justify-center items-center w-full mt-10 lg:mt-0 z-50",
        className
      )}
    >
      <div className="w-14 h-14 animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
    </div>
  );
};

export default Loading;
