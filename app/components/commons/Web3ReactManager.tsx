import { Web3Provider } from "@ethersproject/providers";
import { useWeb3React } from "@web3-react/core";
import { useEffect } from "react";
import { getNetworkConnector } from "../../config/wallet";
import { useEagerConnect } from "../../hooks/useEagerConnect";
import { useInactiveListener } from "../../hooks/useInactiveListener";

const NetworkContextName = "NETWORK";
const network = getNetworkConnector();

export default function Web3ReactManager({ children }: { children: JSX.Element }) {
  const { active } = useWeb3React<Web3Provider>();
  const {
    active: networkActive,
    error: networkError,
    activate: activateNetwork,
  } = useWeb3React(NetworkContextName);

  const triedEager = useEagerConnect();

  useEffect(() => {
    const activate = async () => {
      if (triedEager && !networkActive && !networkError && !active) {
        activateNetwork(network);
      }
    };
    activate();
  }, [triedEager, networkActive, networkError, activateNetwork, active]);

  useInactiveListener(!triedEager);

  if (!triedEager) {
    return null;
  }
  return children;
}
