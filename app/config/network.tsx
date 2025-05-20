import { ReactElement } from "react";
import BNBIcon from "../components/icons/BNBIcon";
import { ChainId } from "../constants/chains";

export const SUPPORTED_NETWORKS: Record<
  number,
  {
    chainId: string;
    chainName: string;
    nativeCurrency: {
      name: string;
      symbol: string;
      decimals: number;
    };
    rpcUrls: string[];
    blockExplorerUrls: string[];
    scanName?: string;
  }
> = {
  // [ChainId.MAINNET]: {
  //     chainId: "0x1",
  //     chainName: "Ethereum",
  //     nativeCurrency: {
  //         name: "Ethereum",
  //         symbol: "ETH",
  //         decimals: 18,
  //     },
  //     rpcUrls: ["https://mainnet.infura.io/v3"],
  //     blockExplorerUrls: ["https://etherscan.com"],
  // },
  // [ChainId.GÖRLI]: {
  //     chainId: "0x5",
  //     chainName: "Goerli",
  //     nativeCurrency: {
  //         name: "Ethereum",
  //         symbol: "ETH",
  //         decimals: 18,
  //     },
  //     rpcUrls: ["https://goerli.infura.io/v3"],
  //     blockExplorerUrls: ["https://goerli.etherscan.io"],
  // },
  [ChainId.BSC]: {
    chainId: "0x38",
    chainName: "Binance Smart Chain",
    nativeCurrency: {
      name: "Binance Coin",
      symbol: "BNB",
      decimals: 18,
    },
    rpcUrls: ["https://bsc-dataseed.binance.org"],
    blockExplorerUrls: ["https://bscscan.com"],
  },
  [ChainId.BSC_TESTNET]: {
    chainId: "0x61",
    chainName: "Binance Smart Chain Testnet",
    nativeCurrency: {
      name: "Binance Coin",
      symbol: "BNB",
      decimals: 18,
    },
    rpcUrls: ["https://data-seed-prebsc-1-s1.binance.org:8545/"],
    blockExplorerUrls: ["https://testnet.bscscan.com"],
  },
  // [ChainId.MATIC]: {
  //     chainId: "0x89",
  //     chainName: "Matic",
  //     nativeCurrency: {
  //         name: "Matic",
  //         symbol: "MATIC",
  //         decimals: 18,
  //     },
  //     rpcUrls: ["https://polygon-rpc.com"],
  //     blockExplorerUrls: ["https://polygonscan.com"],
  // },
  // [ChainId.MATIC_TESTNET]: {
  //     chainId: "0x13881",
  //     chainName: "Mumbai",
  //     nativeCurrency: {
  //         name: "Matic",
  //         symbol: "MATIC",
  //         decimals: 18,
  //     },
  //     rpcUrls: ["https://rpc-mumbai.maticvigil.com/"],
  //     blockExplorerUrls: ["https://mumbai.polygonscan.com"],
  // },
};

// export const SUPPORTED_CHAIN =
//     process.env.NEXT_PUBLIC_NETWORK === "TESTNET"
//         ? [ChainId.GÖRLI, ChainId.BSC_TESTNET, ChainId.MATIC_TESTNET]
//         : [ChainId.MAINNET, ChainId.BSC, ChainId.MATIC];
export const SUPPORTED_CHAIN =
  process.env.NEXT_PUBLIC_NETWORK === "TESTNET" ? [ChainId.BSC_TESTNET] : [ChainId.BSC];

export const DEFAULT_CHAIN_ID = Number(process.env.NEXT_PUBLIC_DEFAULT_CHAIN_ID);

export const NETWORK_DETAILS: Record<
  number,
  { name: string; icon: ReactElement; chainId: number; label: string; value: number }
> = {
  // [ChainId.MAINNET]: {
  //     name: "Ethereum",
  //     label: "Ethereum",
  //     icon: <EthereumIcon />,
  //     chainId: ChainId.MAINNET,
  //     value: ChainId.MAINNET,
  // },
  [ChainId.BSC]: {
    name: "BNB",
    label: "BNB",
    icon: <BNBIcon />,
    chainId: ChainId.BSC,
    value: ChainId.BSC,
  },
  // [ChainId.MATIC]: {
  //     name: "Polygon",
  //     label: "Polygon",
  //     icon: <PolygonIcon />,
  //     chainId: ChainId.MATIC,
  //     value: ChainId.MATIC,
  // },
  // [ChainId.GÖRLI]: {
  //     name: "Goerli",
  //     label: "Goerli",
  //     icon: <EthereumIcon />,
  //     chainId: ChainId.GÖRLI,
  //     value: ChainId.GÖRLI,
  // },
  [ChainId.BSC_TESTNET]: {
    name: "BSC Testnet",
    label: "BSC Testnet",
    icon: <BNBIcon />,
    chainId: ChainId.BSC_TESTNET,
    value: ChainId.BSC_TESTNET,
  },
  // [ChainId.MATIC_TESTNET]: {
  //     name: "Mumbai",
  //     label: "Mumbai",
  //     icon: <PolygonIcon />,
  //     chainId: ChainId.MATIC_TESTNET,
  //     value: ChainId.MATIC_TESTNET,
  // },
};

export const networkOptions =
  process.env.NEXT_PUBLIC_NETWORK === "TESTNET"
    ? [
        //   NETWORK_DETAILS[ChainId.GÖRLI],
        NETWORK_DETAILS[ChainId.BSC_TESTNET],
        //   NETWORK_DETAILS[ChainId.MATIC_TESTNET],
      ]
    : [
        //   NETWORK_DETAILS[ChainId.MAINNET],
        NETWORK_DETAILS[ChainId.BSC],
        //   NETWORK_DETAILS[ChainId.MATIC],
      ];

export const NETWORK_SCAN: Record<number, string | undefined> = {
  // [ChainId.MAINNET]: "Etherscan",
  // [ChainId.GÖRLI]: process.env.NEXT_PUBLIC_GOERLI_SCAN,
  [ChainId.BSC]: process.env.NEXT_PUBLIC_BSC_MAINNET_SCAN,
  [ChainId.BSC_TESTNET]: process.env.NEXT_PUBLIC_BSC_TESTNET_SCAN,
  // [ChainId.MATIC]: "Polygonscan",
  // [ChainId.MATIC_TESTNET]: process.env.NEXT_PUBLIC_MUMBAI_TESTNET_SCAN,
};

export const NETWORK_UNIT: Record<number, string> = {
  // [ChainId.MAINNET]: "ETH",
  // [ChainId.GÖRLI]: "ETH",
  [ChainId.BSC]: "BNB",
  [ChainId.BSC_TESTNET]: "BNB",
  // [ChainId.MATIC]: "MATIC",
  // [ChainId.MATIC_TESTNET]: "MATIC",
};
