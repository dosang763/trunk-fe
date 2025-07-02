import AppButton from "@/components/base/AppButton";
import classNames from "classnames";

interface LibraryEmptyProps {
  className?: string;
}
const LibraryEmpty = ({ className }: LibraryEmptyProps) => {
  return (
    <div
      className={classNames(
        "bg-tertiary/8 flex justify-center items-center",
        className
      )}
    >
      <div className="py-[50px] text-center">
        <div className="text-huge font-bold text-primary2">
          Well, This Looks Empty
        </div>
        <div className="text-sm leading-5 font-medium mt-[5px] text-secondary/60">
          Go on, find something to read
        </div>
        <AppButton
          className="w-[200px] mx-auto mt-5 py-2!"
          variant="contained"
          color="primary"
        >
          Browse Series
        </AppButton>
      </div>
    </div>
  );
};

export default LibraryEmpty;
