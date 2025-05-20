import { CaseReducer, createAction, createSlice, PayloadAction } from "@reduxjs/toolkit";

type TActionTransaction = "transfer-nft" | "transfer-token" | "withdraw";

export interface SerializableTransactionReceipt {
  to: string;
  from: string;
  contractAddress: string;
  transactionIndex: number;
  blockHash: string;
  transactionHash: string;
  blockNumber: number;
  status?: number;
}

export interface TransactionDetails {
  hash: string;
  receipt?: SerializableTransactionReceipt;
  addedTime: number;
  action: TActionTransaction;
  chainId: number;
}

export type TContractState = {
  isConnected: boolean;
  blockNumber: {
    [chainId: number]: number;
  };
  transactions: {
    [chainId: number]: {
      [txHash: string]: TransactionDetails;
    };
  };
};

const initialState: TContractState = {
  isConnected: false,
  blockNumber: {},
  transactions: {},
};

const _handleActivate: CaseReducer<TContractState, PayloadAction<boolean>> = (state, action) => {
  state.isConnected = action.payload;
};

export const addTransaction = createAction<{
  chainId: number;
  hash: string;
  action: TActionTransaction;
}>("contract/addTransaction");

export const updateBlockNumber = createAction<{
  chainId: number;
  blockNumber: number;
}>("contract/updateBlockNumber");

export const removeTransaction = createAction<{
  chainId: number;
  hash: string;
}>("contract/removeTransaction");

const contractSlice = createSlice({
  name: "contract",
  initialState,
  reducers: {
    handleActivate: _handleActivate,
  },
  extraReducers: (builder) => {
    builder.addCase(addTransaction, ({ transactions }, { payload: { chainId, hash, action } }) => {
      if (transactions[chainId]?.[hash]) {
        throw Error("Attempted to add existing transaction.");
      }
      const txs = transactions[chainId] ?? {};
      txs[hash] = {
        hash,
        addedTime: Date.now(),
        chainId,
        action,
      };
      transactions[chainId] = txs;
    });
    builder.addCase(updateBlockNumber, (state, action) => {
      const { chainId, blockNumber } = action.payload;
      if (typeof state.blockNumber[chainId] !== "number") {
        state.blockNumber[chainId] = blockNumber;
      } else {
        state.blockNumber[chainId] = Math.max(blockNumber, state.blockNumber[chainId]);
      }
    });
    builder.addCase(removeTransaction, (state, { payload: { chainId, hash } }) => {
      delete state.transactions[chainId][hash];
    });
  },
});

export const contractActions = contractSlice.actions;

export default contractSlice.reducer;
