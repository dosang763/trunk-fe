import AppButton from "@/components/base/AppButton";
import classNames from "classnames";
import TopBingedSeries from "./TopBingedSeries";
import { useRouter } from "@/i18n/routing";

interface LibraryEmptyProps {
  className?: string;
}
const LibraryEmpty = ({ className }: LibraryEmptyProps) => {
  const router = useRouter();
  return (
    <>
      <div
        className={classNames(
          "bg-tertiary/8 flex justify-center items-center",
          className
        )}
      >
        <div className="py-[50px] text-center">
          <div className="text-huge font-bold text-primary2 dark:text-white">
            Well, This Looks Empty
          </div>
          <div className="text-sm leading-5 font-medium mt-[5px] text-secondary/60 dark:text-neutral-gray8/60">
            Go on, find something to read
          </div>
          <AppButton
            className="w-[200px] mx-auto mt-5 py-2!"
            variant="contained"
            color="primary"
            onClick={router.push.bind(null, "/")}
          >
            Browse Series
          </AppButton>
        </div>
      </div>
      <TopBingedSeries className="my-[30px] justify-center text-[24px] leading-[28px]" />
    </>
  );
};

export default LibraryEmpty;
