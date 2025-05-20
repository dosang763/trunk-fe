import React, { BaseHTMLAttributes, useCallback, useEffect, useState } from "react";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import authApi from "../../services/query/endpoints/auth";

import { Button } from "../bases/Button";
import { Input } from "../bases/Input";
import Modal from "../bases/Modal";

export interface SocialEmailModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
}

const SocialEmailModal = ({ container, onCloseHandler }: SocialEmailModalProps) => {
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const dispatch = useAppDispatch();

  const [handleUpdateEmail, { isError, isSuccess }] = authApi.useUpdateEmailBySocialMutation();

  console.log("isSuccess--", isSuccess);

  const validateEmail = useCallback(() => {
    return email.match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
  }, [email]);

  const handleClickSignUp = useCallback(async () => {
    const validate = validateEmail();
    setError(validate ? "" : "Email Invalid");
    if (validate && userProfile?.id) {
      await handleUpdateEmail({
        userId: userProfile.id,
        email,
      });
    }
  }, [validateEmail, userProfile?.id, handleUpdateEmail, email]);

  const handleChangeInput = useCallback((value: string) => {
    setEmail(value);
  }, []);

  useEffect(() => {
    if (isError) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Incorrect email!",
          type: "danger",
        })
      );
    }
  }, [isError, dispatch]);

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      bBlockClickBGCloseModal={true}
      className="lg:w-[600px] lg:h-fit overflow-y-auto overflow-x-hidden lg:overflow-y-hidden"
    >
      <div className="text-h3 mx-auto font-[600]">Email</div>
      <div className="w-full pt-10 flex justify-center flex-col gap-3">
        <Input
          onChange={(e) => handleChangeInput(e.target.value)}
          placeholder="Please input your email address"
          className="w-full"
        />
        <div>{error && <div className="text-[#e42d25]">{error}</div>}</div>
        <Button onClick={handleClickSignUp} className="btn-primary rounded-[10px]">
          Sign Up
        </Button>
      </div>
    </Modal>
  );
};

export default SocialEmailModal;
