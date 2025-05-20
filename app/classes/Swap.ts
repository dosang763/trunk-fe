export type TSwapConfig = {
  data: TConfigData[];
  message: string;
  success: boolean;
};

export type TConfigData = {
  chainId: number;
  id: number;
  swapRate: number;
  exchangeRate: number;
};

export type TSwapPoolConfig = {
  data: TPoolDataConfig;
  message: string;
  success: boolean;
};

export type TPoolDataConfig = {
  createdAt: string;
  currentValue: string;
  id: number;
  initialValue: string;
  updatedAt: string;
};

export type TRequestSwapArgs = {
  tokenType: string;
  amount: number;
  chainId?: number;
};

export type TConfigPool = {
  data: TConfigPoolData;
  message: string;
  success: boolean;
};

export type TConfigPoolData = {
  id: number;
  valueOfInjection: string;
  minutesOfRoutineInjection: number;
  minimumValueOfCurrentPool: string;
  currentPool: string;
  swapRate: number;
  exchangeRate: number;
};

export type TRequestSwapValidate = {
  amount: string;
};
