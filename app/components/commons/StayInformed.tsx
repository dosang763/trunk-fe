import { useCallback, useEffect, useState } from "react";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch } from "../../hooks/common";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import subscribeApi from "../../services/query/endpoints/subscribe";
import { Button } from "../bases/Button";
import { Input } from "../bases/Input";
import DefaultLayoutTitleComponent from "./DefaultLayoutTitleComponent";

const StayInformed = () => {
  const [isMobile] = useWindowResizeMobile(576);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribe, subscribeResult] = subscribeApi.useSubscribeMutation();
  const dispatch = useAppDispatch();

  const renderDescription = useCallback(() => {
    return (
      <div className="text-[20px] leading-[26px] 3xl:text-[28px] 3xl:leading-[36.4px] font-[600]">
        {isMobile ? (
          <div>Subscribe to TOO3 and get updates straight to your Inbox</div>
        ) : (
          <>
            <div>Subscribe to TOO3 and get updates</div>
            <div>straight to your Inbox</div>
          </>
        )}
      </div>
    );
  }, [isMobile]);

  const handleChangeInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
  }, []);

  const validateEmail = useCallback((email: string) => {
    return email.match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
  }, []);

  const handleSubscribe = useCallback(() => {
    const validate = validateEmail(email);
    setError(validate ? "" : "Invalid email");
    if (validate) {
      subscribe({
        email,
      });
    }
  }, [email, validateEmail, subscribe]);

  useEffect(() => {
    const { isSuccess, isError, error } = subscribeResult;
    if (isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Subscribed successfully",
        }),
      );
      setEmail("");
      return;
    }
    if (isError && error) {
      if ("status" in error) {
        const errMsgRaw = "error" in error ? error.error : JSON.stringify(error.data);
        const title = JSON.parse(errMsgRaw).message[0];
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title,
          }),
        );
      }
      return;
    }
  }, [subscribeResult, dispatch]);

  return (
    <DefaultLayoutTitleComponent
      title="Stay Informed"
      bg="bg-[#95FF7B]"
      description={renderDescription()}
      customTitleClass="!mb-[20px]"
    >
      <div className="gap-[10px] flex flex-col">
        <div className="flex flex-col lg:flex-row justify-center mt-[40px] lg:mt-[60px] gap-[16px]">
          <Input
            className="border-[2px] border-[#000] pl-[30px] pr-[20px] py-[16.3px] w-full lg:max-w-[400px] dark:text-[#000] dark:border-black dark:focus:border-black/70 dark:placeholder:text-black text-[20px] leading-[20px] placeholder:text-black"
            placeholder="Enter your e-mail address"
            value={email}
            onChange={handleChangeInput}
          />
          <Button
            onClick={handleSubscribe}
            className="w-full lg:w-[205px] about-btn text-white !py-[20px] relative text-[20px] leading-[20px] font-[400]"
          >
            Subscribe
          </Button>
        </div>
        {error && <div className="text-[#EE312F] text-[14px] text-center">{error}</div>}
      </div>
    </DefaultLayoutTitleComponent>
  );
};

export default StayInformed;
