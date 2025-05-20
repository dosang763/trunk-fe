export type TProcessBadgeArgs = {
  userId: number;
  time: number;
};

export type AwaitBadgeResponse = {
  data: {
    message: boolean;
  };
  error: {
    data: {
      message: string[];
    };
  };
};

export type AwaitConfirmClaimBadgeResponse = {
  data: {
    message: string[];
  };
};
