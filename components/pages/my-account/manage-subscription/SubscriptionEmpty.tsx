import AppButton from "@/components/base/AppButton";
import { useTranslations } from "next-intl";

const SubscriptionEmpty = () => {
  const t = useTranslations("common");
  return (
    <div>
      <div className="bg-tertiary/8 h-[251px] rounded-lg flex justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <div className="text-huge font-bold text-primary2 dark:text-white">
            {t("manage-subscription.no-data")}
          </div>
          <div className="text-huge font-medium text-secondary/60 dark:text-neutral-gray8/60">
            {t("manage-subscription.no-data-note")}
          </div>
        </div>
      </div>
      <AppButton className="max-w-[500px] w-full mx-auto mt-[50px]">
        {t("manage-subscription.explore-plan")}
      </AppButton>
    </div>
  );
};

export default SubscriptionEmpty;
