import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";

export interface IGoodbyeModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const GoodbyeModal = ({ container, propsState }: IGoodbyeModalProps) => {
  const { onCloseHandler, onConfirmHandler } = propsState || {};
  return (
    <AppModal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            Goodbye for Now
          </h2>
          <div className="text-base font-medium text-secondary/60 mt-[15px] flex flex-col gap-4 mb-[50px]">
            Thank you for using SmileToon. We hope to see you again soon!
          </div>
          <AppButton
            onClick={onConfirmHandler}
            variant="contained"
            color="secondary"
            size="m"
            className="mx-auto w-full"
          >
            OK
          </AppButton>
        </div>
      </div>
    </AppModal>
  );
};

export default GoodbyeModal;
