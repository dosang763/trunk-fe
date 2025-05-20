export type TRegisterReturn = {
  data: {
    message: string;
    success: boolean;
  };
};
export type ForgotPasswordPayload = {
  message: string;
  success: boolean;
  data: {
    message: string;
  };
};

export type TResetPasswordReturn = {
  type: string;
  message: string;
};

export type TCheckTokenReturn = {
  type: string;
  message: string;
};

export type TResetPasswordArg = {
  token: string;
  password: string;
};

export type TLoginForm = {
  email: string;
  password: string;
  ref: string;
  passwordConfirmation?: string;
};

export type TRegisterArg = Partial<TLoginForm>;

export type TLoginReturn = {
  message: string;
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
};

export type TEmailVerifyRequest = {
  token: string;
  ref: string;
};

export type TEmailVerifyReturn = {
  data: {
    accessToken: string;
  };
  type: string;
  message: string;
};

export type TEmailVerifyArg = {
  email: string;
};

export type TLoginArg = {
  email: string;
  password: string;
  ref: string;
};

export type TStatisticSystem = {
  message: string;
  success: boolean;
  data: {
    totalUser: number;
    totalAccessLogin: number;
  };
};

export type TRefreshTokenReturn = {
  data: {
    message: string;
    success: boolean;
    data: {
      accessToken: string;
    };
  };
};

export type TCheckToomicEmailReturn = {
  result: "OK" | "Fail";
};

export type TUpdateEmailArgs = {
  email: string;
  userId: number;
};

export type TAuthRealationUuidReturn = {
  message: string;
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
};
