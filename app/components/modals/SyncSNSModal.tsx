import { BaseHTMLAttributes } from "react";
import Modal from "../bases/Modal";
import SocialLogin from "../commons/SocialLogin";

export interface ISyncSNSModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

const SyncSNSModal = ({ container }: ISyncSNSModalProps) => {
  return (
    <Modal container={container}>
      <SocialLogin isSyncSNS={true} />
    </Modal>
  );
};

export default SyncSNSModal;
