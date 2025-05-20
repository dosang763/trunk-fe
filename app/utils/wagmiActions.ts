import {
  GetContractResult,
  ReadContractResult,
  getContract,
  prepareWriteContract,
  readContract,
  waitForTransaction,
  writeContract,
} from "@wagmi/core";
import { Abi } from "viem";
import NFT_BADGE_ABI from "../../docs/abi/NFTBadge";
import NFT_EQUIPMENT_ABI from "../../docs/abi/NFTEquipment";
import NFT_CHARACTER_ABI from "../../docs/abi/NTFCharacter";
import TMG_TOKEN_ABI from "../../docs/abi/TMGToken";
import TOOMICS_ABI from "../../docs/abi/Toomics";
import ERC20_PERMIT_ABI from "../../docs/abi/erc20-permit";
import { TContract, TWagmiParams, TWagmiWriteContractReturn } from "../classes/Contract";
import {
  NFT_BADGE_ADDRESS,
  NFT_CHARACTER_ADDRESS,
  NFT_EQUIPMENT_ADDRESS,
  TMG_ADDRESS,
  TOOMICS_ADDRESS,
} from "../constants/contractAddress";

const getAddressAbi = (
  typeContract: TContract,
  chainId: number,
): { address: `0x${string}` | null; abi: Abi | null } => {
  switch (typeContract) {
    case "token":
    case "tokenERC20Permit":
      return {
        address: `0x${TMG_ADDRESS[chainId]?.slice(2)}`,
        abi: ERC20_PERMIT_ABI as Abi,
      };
    case "toomics":
      return {
        address: `0x${TOOMICS_ADDRESS[chainId]?.slice(2)}`,
        abi: TOOMICS_ABI as Abi,
      };
    case "badge":
      return {
        address: `0x${NFT_BADGE_ADDRESS[chainId]?.slice(2)}`,
        abi: NFT_BADGE_ABI as Abi,
      };
    case "characters":
      return {
        address: `0x${NFT_CHARACTER_ADDRESS[chainId]?.slice(2)}`,
        abi: NFT_CHARACTER_ABI as Abi,
      };
    case "equipment":
      return {
        address: `0x${NFT_EQUIPMENT_ADDRESS[chainId]?.slice(2)}`,
        abi: NFT_EQUIPMENT_ABI as Abi,
      };
    case "tmg":
      return {
        address: `0x${TMG_ADDRESS[chainId]?.slice(2)}`,
        abi: TMG_TOKEN_ABI as Abi,
      };
    default:
      return { address: null, abi: null };
  }
};

export const wagmiReadContract = async (props: TWagmiParams): Promise<ReadContractResult> => {
  try {
    const { typeContract, functionName, chainId, args } = props;
    const { address, abi } = getAddressAbi(typeContract, chainId);
    if (!address || !abi || !functionName) return;
    return await readContract({ address, abi, functionName, args });
  } catch (e) {
    return e;
  }
};

export const wagmiWriteContract = async (
  props: TWagmiParams,
): Promise<TWagmiWriteContractReturn> => {
  try {
    const { typeContract, functionName, chainId, args } = props;
    const { address, abi } = getAddressAbi(typeContract, chainId);
    if (!address || !abi || !functionName) return {};
    const config = await prepareWriteContract({ address, abi, functionName, args });
    const { hash } = await writeContract(config);
    const data = await waitForTransaction({
      hash,
    });
    return data as TWagmiWriteContractReturn;
  } catch (e) {
    console.error("ERROR: ", e);
    return {};
  }
};

// export const wagmiActions = async (
//     props: TWagmiParams
// ): Promise<TWagmiWriteContractReturn | GetContractResult> => {
//     let result;
//     const { typeActions, typeContract, functionName, chainId, args } = props;
//     const { address, abi } = getAddressAbi(typeContract, chainId);
//     if (!address || !abi) return {};
//     switch (typeActions) {
//         case "readContract":
//             if (!functionName) return {};
//             await readContract({ address, abi, functionName, args });
//             return {};
//         case "writeContract":
//             if (!functionName) return {};
//             result = await wagmiWriteContract(address, abi, functionName, args);
//             if (!result) return {};
//             else return result;
//         default:
//             return {};
//     }
// };

export const wagmiGetContract = (
  typeContract: TContract,
  chainId: number,
): GetContractResult | null => {
  const { address, abi } = getAddressAbi(typeContract, chainId);
  if (!address || !abi) return null;
  return getContract({
    address,
    abi,
  });
};
