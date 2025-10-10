import Key24Icon from "@/public/icons/key24.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useModal from "@/hooks/useModal";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export interface IExpiredResetPasswordModalProps {
  container: HTMLElement;
}

const ExpiredResetPasswordModal = ({
  container,
}: IExpiredResetPasswordModalProps) => {
  const t = useTranslations("common");
  const router = useRouter();
  const { shift } = useModal();
  const onConfirmHandler = () => {
    router.push("/"); //after to be changed to replace method
    shift();
  };
  return (
    <AppModal
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col text-center w-full">
        <div className="mx-auto p-2.5 bg-primary1 rounded-lg">
          <Key24Icon className="text-primary" />
        </div>
        <div className="w-full mt-5">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("create-new-password.expired-reset-password-modal.title")}
          </h2>
          <div className="text-base font-medium text-secondary/60 dark:text-neutral-gray8/60 mt-[15px] flex flex-col gap-4 mb-[50px]">
            {t("create-new-password.expired-reset-password-modal.note")}
          </div>
          <AppButton
            onClick={onConfirmHandler}
            variant="contained"
            color="primary"
            size="m"
            className="mx-auto w-full"
          >
            {t("create-new-password.back-to-main-page")}
          </AppButton>
        </div>
      </div>
    </AppModal>
  );
};

export default ExpiredResetPasswordModal;
