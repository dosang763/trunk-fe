import IconSmileyHappyIcon from "@/public/icons/Icon-smiley-happy.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";
import useAuth from "@/hooks/useAuth";

export interface IAlertLoginComicsModalProps {
  container: HTMLElement;
}

const AlertLoginComicsModal = ({ container }: IAlertLoginComicsModalProps) => {
  const t = useTranslations("common");
  const { openModal, shift } = useModal();
  const { loginInfo } = useAuth();
  const onConfirmHandler = () => {
    shift();
    if (loginInfo?.email) {
      // Nếu có email trong loginInfo, mở login modal
      openModal({
        type: "popup/login",
      });
    } else {
      // Nếu không có email, mở signup modal
      openModal({
        type: "popup/sign-up",
      });
    }
  };
  return (
    <AppModal
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col items-center text-center w-full">
        <IconSmileyHappyIcon />
        <div className="w-full mt-5">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("episode.log-in-now-and-enjoy-free-comics")}
          </h2>
          <div className="text-base font-medium text-secondary/60 dark:text-neutral-gray8/60 mt-2.5 flex flex-col gap-4">
            {t("episode.episode-info-note")}
          </div>
          <AppButton
            onClick={onConfirmHandler}
            variant="contained"
            color="primary"
            className="mx-auto mt-[50px] w-full"
          >
            {t("button.ok")}
          </AppButton>
        </div>
      </div>
    </AppModal>
  );
};

export default AlertLoginComicsModal;
