import AppButton from "@/components/base/AppButton";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import classNames from "classnames";
import { useTranslations } from "next-intl";

const SubscriptionEmpty = ({ className }: { className?: string }) => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const handleOpenSubscriptionModal = () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/subscription",
      })
    );
  };
  return (
    <div>
      <div
        className={classNames(
          "bg-tertiary/8 h-[251px] rounded-lg flex justify-center items-center",
          className
        )}
      >
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <div className="text-huge font-bold text-primary2 dark:text-white">
            {t("manage-subscription.no-data")}
          </div>
          <div className="text-huge font-medium text-secondary/60 dark:text-neutral-gray8/60">
            {t("manage-subscription.no-data-note")}
          </div>
        </div>
      </div>
      <AppButton
        className="max-w-[500px] w-full mx-auto mt-[50px]"
        onClick={handleOpenSubscriptionModal}
      >
        {t("manage-subscription.explore-plan")}
      </AppButton>
    </div>
  );
};

export default SubscriptionEmpty;
