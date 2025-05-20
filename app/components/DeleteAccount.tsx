import Head from "next/head";
import { useRouter } from "next/router";
import { useCallback, useContext, useState } from "react";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch } from "../hooks/common";
import { Button } from "./bases/Button";
import { TextArea } from "./bases/TextBox";

const DeleteAccountComponent = () => {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const [comment, setComment] = useState<string>("");
  const router = useRouter();

  const handleClickOnCancelBtn = useCallback(() => {
    router.push(ROUTER.MY_PROFILE);
  }, [router]);

  const handleDeleteAccount = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-delete-account",
        propsState: {
          comment,
        },
      }),
    );
  }, [dispatch, comment]);

  return (
    <>
      <Head>
        <title>{lang["profile/delete-account"]} - TOO3</title>
      </Head>
      <div className="flex flex-col w-full px-6 pt-[30px] pb-[60px] lg:py-0 lg:px-0 lg:w-[368px] justify-start items-stretch gap-4">
        <div className="font-bold text-[45px] leading-[45px] dark:text-[#FFFFFFE5] mb-[4px] w-[50%]">
          {lang["profile/delete-account"]}
        </div>
        <div className="text-[14px] leading-[18px] text-[#00000080] dark:text-white/50">
          <div>{lang["delete-account/note-3"]}</div>
          <div>{lang["delete-account/note-4"]}</div>
        </div>
        <div className="mt-[29px]">
          <div className="mb-[8px] text-black dark:text-white/90">{lang["profile/comment"]}</div>
          <TextArea
            placeholder="TOO3 would like to hear your thoughts."
            className="h-[240px] w-full !bg-white dark:!bg-[#232323] placeholder:text-[16px] placeholder:leading-[22px]"
            onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) =>
              setComment(event.target.value)
            }
          />
        </div>
        <Button
          type="button"
          className="btn-lg contained-default mt-[28px] dark:bg-[#232323] dark:text-[#898989] dark:border-[#FFFFFF33]"
          onClick={handleClickOnCancelBtn}
        >
          {lang["button/cancel"]}
        </Button>
        <Button type="button" className="btn-lg contained-primary" onClick={handleDeleteAccount}>
          {lang["profile/delete-account"]}
        </Button>
      </div>
    </>
  );
};

export default DeleteAccountComponent;
