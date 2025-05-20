import { ReactElement } from "react";

export type TSocialProfile = {
  id: number;
  userId: number;
  socialId: string;
  socialName: string;
  type: EUserLoginWithSocial;
  createdAt: Date;
  updatedAt: Date;
};

export type TUserSocial = {
  id: number;
  email: string;
  social: TSocialProfile;
};

export enum EUserLoginWithSocial {
  GOOGLE = "google",
  FACEBOOK = "facebook",
  TWITTER = "twitter",
  LINE = "line",
  YAHOO = "yahoo",
  APPLE = "apple",
}

export type TIconSocial = {
  type: EUserLoginWithSocial;
  icon: ReactElement;
  class: string;
};
