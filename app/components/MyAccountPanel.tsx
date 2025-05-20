import BigNumber from "bignumber.js";
import cn from "classnames";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useState } from "react";
import { TIconSocial } from "../classes/Social";
import { listLoginSNS } from "../config/social";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import authApi from "../services/query/endpoints/auth";
import userApi from "../services/query/endpoints/user";
import { formatIntBalance, formatReadingTimeRequired, shortenString } from "../utils/format";
import { Button } from "./bases/Button";
import { Input } from "./bases/Input";
import Tooltip from "./bases/Tooltip";
import Panel from "./commons/Panel";
import ReminderIcon from "./icons/RemiderIcon";
import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";

type Props = {
  className?: string;
};

const remindEmail =
  "As your sign-up account does not have an associated email address, you are currently unable to receive emails regarding certain activities, such as when creating a new TOO3 wallet and receiving a private key, receiving notifications about offers or purchases on your NFTs, and receiving notifications when your withdrawal requests are approved by admins. To start receiving emails, please update your email address by providing it here.";

const MyAccountPanel = ({ className }: Props) => {
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const { lang } = useContext(AppContext).state;
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [handleUpdateEmail, { isError }] = authApi.useUpdateEmailBySocialMutation();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();

  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [iconSocial, setIconSocial] = useState<TIconSocial | null>();

  const validateEmail = useCallback(() => {
    return email.match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    );
  }, [email]);

  const handleChangeEmail = useCallback((value: string) => {
    setEmail(value);
  }, []);

  const handleSaveEmail = useCallback(async () => {
    const validate = validateEmail();
    setError(validate ? "" : "Invalid email");
    if (!validate || !userProfile?.id) return;
    await handleUpdateEmail({
      userId: userProfile.id,
      email,
    });
    await getUserProfile(undefined);
    setIsEdit(false);
    dispatch(
      toastMessageActions.addToastMessage({
        title: "Updated mail successfully",
        description: "You have updated email address successfully.",
        type: "success",
      }),
    );
  }, [validateEmail, userProfile?.id, handleUpdateEmail, email, getUserProfile, dispatch]);

  const handleEditEmail = useCallback(() => {
    if (!userProfile?.email) return;
    setIsEdit(true);
    setEmail(userProfile?.email);
  }, [userProfile?.email]);

  const handleClickChangePassword = useCallback(() => {
    router.replace(ROUTER.CHANGE_PASSWORD);
  }, [router]);

  const handleClickAccountSettings = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/account-settings",
      }),
    );
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Incorrect email!",
          type: "danger",
        }),
      );
    }
  }, [isError, dispatch]);

  useEffect(() => {
    if (!userProfile?.social) return;
    const icon = listLoginSNS.find((item) => item.type === userProfile?.social.type);
    if (icon) setIconSocial(icon);
    else setIconSocial(null);
  }, [userProfile?.social && userProfile?.social.type]);

  return (
    <Panel isShadow={false} className={cn("py-6 px-4 lg:px-8", className)}>
      <div className="flex flex-row items-center gap-3 text-h6 font-semibold dark:text-white">
        <div className="flex justify-between w-full items-center">
          <div className="flex items-center gap-[6px]">
            <div>{lang["profile/my-account"]}</div>
            {!userProfile?.email && (
              <Tooltip
                className="text-[12px] w-[60vw] max-h-[400px] overflow-y-auto md:w-[550px] text-start whitespace-pre-wrap"
                message={remindEmail as string}
                positionY="left"
                positionX="bottom"
                contentClassName="top-[100%]"
              >
                <ReminderIcon className="w-[24px] h-[24px] mt-2" fill="#808080" />
              </Tooltip>
            )}
          </div>
          <div
            onClick={handleClickAccountSettings}
            className="text-[14px] leading-[14px] font-[400] underline cursor-pointer"
          >
            {lang["profile/account-settings"]}
          </div>
          {/* {userProfile?.method === "normal" && (
                        <div
                            onClick={handleClickChangePassword}
                            className="text-[14px] leading-[14px] font-[400] underline cursor-pointer"
                        >
                            {lang["profile/change-password"]}
                        </div>
                    )} */}
        </div>
      </div>
      <div className="mt-3 px-[20px] py-[10px] lg:py-[15px] w-full flex flex-row items-center bg-black/5 dark:bg-white/5 rounded-[10px] gap-[10px]">
        <div className="hidden lg:flex flex-row gap-2 shrink-0 items-center mr-5">
          <div className="text-black/50 dark:text-white/50 text-[14px]">
            {lang["profile/email-address"]}
          </div>
        </div>
        {userProfile?.email && !isEdit ? (
          <>
            {userProfile?.social && iconSocial ? (
              <div className="w-[27px] h-[27px]">
                <div className={iconSocial.class}>{iconSocial.icon}</div>
              </div>
            ) : (
              <div className="min-w-[24px] min-h-[24px] rounded-full bg-black/70 flex justify-center items-center text-white font-bold text-[12px]">
                {userProfile && <p>{userProfile.email.slice(0, 1).toUpperCase()}</p>}
              </div>
            )}
            <div className="w-fit font-semibold dark:text-white truncate pr-8">
              {userProfile?.email}
            </div>
            {userProfile.isNotEmailWhenRegisterSocial && (
              <Button className={cn("contained-primary cursor-pointer")} onClick={handleEditEmail}>
                Edit
              </Button>
            )}
          </>
        ) : (
          <div className="w-full lg:w-auto">
            <div className="flex flex-row items-center gap-3 w-full lg:w-auto">
              <Input
                className="w-full lg:w-[200px]"
                placeholder="Enter email address"
                onChange={(e) => handleChangeEmail(e.target.value)}
                value={email}
              />
              <Button
                className={cn("contained-primary cursor-pointer z-9")}
                onClick={handleSaveEmail}
                disabled={email === ""}
              >
                Save
              </Button>
            </div>
            <div>{error && <div className="text-[#e42d25]">{error}</div>}</div>
          </div>
        )}
      </div>
      <div className="mt-3 text-h9 grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 lg:grid-flow-col gap-y-[5px] gap-x-[20px]">
        <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="text-black/70 lg:text-black dark:text-white/70 dark:lg:text-white/90">
            {lang["profile/total-earning"]}
          </div>
          <div className="flex row items-center justify-between font-semibold text-black dark:text-white/90">
            <div className="flex items-center">
              <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                <SRTIcon />
              </div>
              EP
            </div>
            {shortenString({
              str: formatIntBalance(userProfile?.RTEarned, 3),
              maxLength: 30,
            })}
          </div>
          <div className="flex row items-center justify-between font-semibold text-black dark:text-white/90">
            <div className="flex items-center">
              <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                <SGTIcon />
              </div>
              FLKZ
            </div>
            {shortenString({
              str: formatIntBalance(userProfile?.GTEarned, 3),
              maxLength: 30,
            })}
          </div>
        </div>
        <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="text-black/70 lg:text-black dark:text-white/70 dark:lg:text-white/90">
            {lang["profile/total-spending"]}
          </div>
          <div className="flex items-center justify-between font-semibold text-black dark:text-white/90">
            <div className="flex items-center">
              <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                <SRTIcon />
              </div>
              EP
            </div>
            {shortenString({
              str: formatIntBalance(userProfile?.RTSpending, 3),
              maxLength: 30,
            })}
          </div>
          <div className="flex items-center justify-between font-semibold text-black dark:text-white/90">
            <div className="flex items-center">
              <div className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1">
                <SGTIcon />
              </div>
              FLKZ
            </div>
            {shortenString({
              str: formatIntBalance(userProfile?.GTSpending, 3),
              maxLength: 30,
            })}
          </div>
        </div>
        <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/r2e-episode-limit"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {shortenString({
                str: formatIntBalance(userProfile?.r2eEpisodesLimit, 0),
                maxLength: 10,
              })}
            </div>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/r2e-episode-left"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {shortenString({
                str: formatIntBalance(userProfile?.episodesLeft, 0),
                maxLength: 10,
              })}
            </div>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/total-episodes-read"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {shortenString({
                str: formatIntBalance(userProfile?.totalEpisodesRead, 0),
                maxLength: 10,
              })}
            </div>
          </div>
        </div>
        <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px]">
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/character-owned"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {shortenString({
                str: formatIntBalance(userProfile?.charactersOwned, 0),
                maxLength: 10,
              })}
            </div>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/equipment-owned"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {shortenString({
                str: formatIntBalance(userProfile?.quipmentOwned, 0),
                maxLength: 10,
              })}
            </div>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">{lang["profile/badges-owned"]}</div>
            <div className="font-semibold text-black dark:text-white/90">
              {shortenString({
                str: formatIntBalance(userProfile?.badgesOwned, 0),
                maxLength: 10,
              })}
            </div>
          </div>
        </div>
        <div className="flex flex-col px-[20px] py-[15px] gap-[15px] lg:gap-[10px] border-[1px] border-black/10 dark:border-white/10 rounded-[10px] lg:row-span-2">
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/average-time-per-episode"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {formatReadingTimeRequired(
                new BigNumber(userProfile?.avgTimePerEpisode || "0").toNumber(),
              )}
            </div>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="text-black/70 dark:text-white/70">
              {lang["profile/average-read-time-day"]}
            </div>
            <div className="font-semibold text-black dark:text-white/90">
              {`${formatReadingTimeRequired(
                new BigNumber(userProfile?.averageReadTimePerDay || "0").toNumber(),
              )}`}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default MyAccountPanel;
