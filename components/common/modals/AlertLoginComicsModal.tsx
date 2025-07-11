import IconSmileyHappyIcon from "@/public/icons/Icon-smiley-happy.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useModal from "@/hooks/useModal";

export interface IAlertLoginComicsModalProps {
  container: HTMLElement;
}

const AlertLoginComicsModal = ({ container }: IAlertLoginComicsModalProps) => {
  const { openModal, shift } = useModal();
  const onConfirmHandler = () => {
    shift();
    openModal({
      type: "popup/login",
    });
  };
  return (
    <AppModal
      bCloseBtn={false}
      container={container}
      className="w-[405px] pt-12 pb-14 lg:p-[30px]"
    >
      <div className="flex flex-col items-center text-center w-full">
        <IconSmileyHappyIcon />
        <div className="w-full mt-5">
          <h2 className="leading-[130%] font-bold dark:text-white">
            Log in now and enjoy free comics
          </h2>
          <div className="text-base font-medium text-secondary/60 mt-2.5 flex flex-col gap-4">
            New stories are added every day—your next favorite is waiting!
          </div>
          <AppButton
            onClick={onConfirmHandler}
            variant="contained"
            color="primary"
            className="mx-auto mt-[50px] w-full"
          >
            OK
          </AppButton>
        </div>
      </div>
    </AppModal>
  );
};

export default AlertLoginComicsModal;
