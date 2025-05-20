import React, { useContext } from "react";
import Modal from "../bases/Modal";
import Image from "next/image";
import { Button } from "../bases/Button";
import AppContext from "../../contexts/AppContext";

export interface ICheckRegisteredEmailToomicModalProps {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState?: {
    email: string;
  };
}

function CheckRegisteredEmailToomicModal({
  container,
  onCloseHandler,
}: ICheckRegisteredEmailToomicModalProps) {
  const { lang } = useContext(AppContext).state;
  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[500px] pt-12 pb-14 lg:px-16"
    >
      <div className="flex text-center w-full">
        <div className="flex flex-col items-center">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/tick-failed.svg`}
            alt=""
            width="120px"
            height="120px"
          />

          <div className="text-h4 font-semibold mt-6 dark:text-white">
            {lang["auth/required-register-detail"]}
          </div>
          <a href="https://toomics.com" target="_blank" rel="noreferrer">
            <Button
              type="button"
              className="contained-primary btn-lg w-[242px] font-semibold text-white mt-9"
            >
              <span>{lang["button/to-toomics"]}</span>
            </Button>
          </a>
        </div>
      </div>
    </Modal>
  );
}

export default CheckRegisteredEmailToomicModal;
