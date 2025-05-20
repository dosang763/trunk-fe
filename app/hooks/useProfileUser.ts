import { useLayoutEffect, useState } from "react";
import { TUserInformation } from "../classes/User";
import { useAppDispatch, useAppSelector } from "./common";

export const useProfileUser = (): TUserInformation => {
  const dispatch = useAppDispatch();

  const [profileUser, setProfileUser] = useState<TUserInformation | unknown>({});
  const { user, isAuth } = useAppSelector((state) => state.auth);

  useLayoutEffect(() => {
    if (user) {
      return setProfileUser(user);
    }

    setProfileUser({});
  }, [user]);

  useLayoutEffect(() => {
    if (isAuth) {
      return;
    }
  }, [isAuth, dispatch]);

  return profileUser as TUserInformation;
};
