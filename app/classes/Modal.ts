import { ethers } from "ethers";
import React from "react";
import AbortSellingModal, { IAbortSellingModalProps } from "../components/modals/AbortSellingModal";
import AcceptOfferModal, {
  IAcceptOfferModalProps,
  IStateAcceptOfferModal,
} from "../components/modals/AcceptOfferModal";
import CancelOfferModal, {
  ICancelOfferModalProps,
  IStateCancelOfferModal,
} from "../components/modals/CancelOfferModal";
import CharacterListReadToEarnModal, {
  ICharacterListReadToEarnModalProps,
} from "../components/modals/CharacterListReadToEarnModal";
import CheckRegisteredEmailToomicModal, {
  ICheckRegisteredEmailToomicModalProps,
} from "../components/modals/CheckRegisteredEmailToomic";
import ConfirmBadgePurchaseModal, {
  IConfirmBadgePurchaseModalProps,
} from "../components/modals/ConfirmBadgePurchaseModal";
import ConfirmCharacterPurchaseModal, {
  IConfirmCharacterPurchaseModalProps,
} from "../components/modals/ConfirmCharacterPurchaseModal";
import ConfirmCreateAccountModal, {
  IConfirmCreateAccountModalProps,
} from "../components/modals/ConfirmCreateAccountModal";
import ConfirmEquipmentPurchaseModal, {
  IConfirmEquipmentPurchaseModalProps,
} from "../components/modals/ConfirmEquipmentPurchaseModal";
import ConfirmImportAccountModal, {
  IConfirmImportAccountModalProps,
} from "../components/modals/ConfirmImportAccountModal";
import ConfirmRefillHPModal, {
  IConfirmRefillHPModalProps,
} from "../components/modals/ConfirmRefillHPModal";
import ConfirmRefillStaminaModal, {
  IConfirmRefillStaminaModal,
} from "../components/modals/ConfirmRefillStaminaModal";
import ConfirmRemoveEquipmentModal, {
  IConfirmRemoveEquipmentModalProps,
} from "../components/modals/ConfirmRemoveEquipmentModal";
import ConfirmSendPrivateKey, {
  IConfirmSendPrivateKeyModalProps,
} from "../components/modals/ConfirmSendPrivateKey";
import ConfirmSendTokenModal, {
  IConfirmSendTokenProps,
} from "../components/modals/ConfirmSendTokenModal";
import ConfirmSwapModal, { IConfirmSwapModalProps } from "../components/modals/ConfirmSwap";
import ConfirmTransaction, {
  IConfirmTransactionModalProps,
} from "../components/modals/ConfirmTransactionModal";
import ConfirmWithdrawNft, {
  IConfirmWithdrawNftProps,
} from "../components/modals/ConfirmWithdrawNft";
import ConfirmYourClaimBadgeModal, {
  IConfirmYourClaimBadgeModalProps,
} from "../components/modals/ConfirmYourClaimBadgeModal";
import ConfirmYourClaimTokenModal, {
  IConfirmYourClaimTokenModalProps,
} from "../components/modals/ConfirmYourClaimToken";
import ConnectWalletModal, {
  IConnectWalletModalProps,
} from "../components/modals/ConnectWalletModal";
import CreateNewWalletModal, {
  ICreateNewWalletModalProps,
} from "../components/modals/CreateNewWalletModal";
import EnhanceCharacterModal, {
  IEnhanceCharacterModalProps,
} from "../components/modals/EnhanceCharacterModal";
import EnhanceCharacterSuccessModal, {
  IEnhanceCharacterSuccessProps,
} from "../components/modals/EnhanceCharacterSuccessModal";
import GiftBoxModal, { IGiftBoxModalProps } from "../components/modals/GiftBoxModal";
import ImportAccountModal, {
  IImportAccountModalProps,
} from "../components/modals/ImportAccountModal";
import LevelUpCharacterModal, {
  ILevelUpCharacterModalProps,
} from "../components/modals/LevelUpCharacterModal";
import MakeBadgeOfferModal, {
  IMakeBadgeOfferModalProps,
} from "../components/modals/MakeBadgeOfferModal";
import MakeCharacterOfferModal, {
  IMakeCharacterOfferModalProps,
} from "../components/modals/MakeCharacterOfferModal";
import MakeEquipmentOfferModal, {
  IMakeEquipmentOfferModalProps,
} from "../components/modals/MakeEquipmentOfferModal";
import MintCharacterSuccessModal, {
  IMintCharacterSuccessProps,
} from "../components/modals/MintCharacterSuccessModal";
import MintCharacterModal, {
  IMintCharacterProps,
} from "../components/modals/MintNewCharacterModal";
import MyBadgesModal, { IMyBadgeModalProps } from "../components/modals/MyBadgesModal";
import OpenGiftBoxModal, { IOpenGiftBoxModalProps } from "../components/modals/OpenGiftBoxModal";
import OpenGiftBoxSuccessModal, {
  IOpenGiftBoxSuccessProps,
} from "../components/modals/OpenGiftBoxSuccessModal";
import RequireCreateNewWalletModal, {
  IRequireCreateNewWalletModalProps,
} from "../components/modals/RequireCreateNewWalletModal";
import SelectAccountSightnWalletModal, {
  ISelectAccountSightnWalletModalProps,
} from "../components/modals/SelectAccountSightnWalletModal";
import SelectEquipmentModal, {
  ISelectEquipmentModalProps,
  TEquipmentState,
} from "../components/modals/SelectEquipmentModal";
import SelectWalletModal, { ISelectWalletModalProps } from "../components/modals/SelectWalletModal";
import SellingBadgeModal, { ISellingBadgeModalProps } from "../components/modals/SellingBadgeModal";
import SellingCharacterModal, {
  ISellingCharacterModalProps,
} from "../components/modals/SellingCharacterModal";
import SellingEquipmentModal, {
  ISellingEquipmentModalProps,
} from "../components/modals/SellingEquipmentModal";
import SendTokenModal, { ISendTokenModalProps } from "../components/modals/SendTokenModal";
import SocialEmailModal from "../components/modals/SocialEmailModal";
import UpgradeEquipmentModal, {
  IUpgradeEquipmentModalProps,
} from "../components/modals/UpgradeEquipmentModal";
import UpgradeEquipmentSuccessModal, {
  IUpgradeEquipmentSuccessModalProps,
} from "../components/modals/UpgradeEquipmentSuccessModal";
import VerificationEmailModal, {
  IVerificationEmailModalProps,
} from "../components/modals/VerificationEmailModal";
import WarningUploadModal, {
  IWarningUploadModalProps,
} from "../components/modals/WarningUploadModal";
import WelcomeGiftModal, { IWelcomeGiftModalProps } from "../components/modals/WelcomeGiftModal";
import WithdrawRewardsModal, {
  IWithdrawRewardsModalProps,
} from "../components/modals/WithdrawRewardsModal";
import { ETypeUpdateRequest } from "./Contract";
import { TEquipmentReceive, TGiftBox } from "./GiftBox";
import { EToken_Type, TBadgesConfig } from "./User";
import { TLevel, TNftBadge, TNftCharacter, TNftEquipment, TNftUndepositQuery } from "./nft";
import ReasonsBanModal, { IReasonsBanModalProps } from "../components/modals/ReasonsBanModal";
import SyncSNSModal, { ISyncSNSModalProps } from "../components/modals/SyncSNSModal";
import ShareLinkModal, { IShareLinkModalProps } from "../components/modals/ShareLinkModal";
import AccountSettingModal, {
  IAccountSettingModalProps,
} from "../components/modals/AccountSettingModal";
import ConfirmDeleteAccountModal, {
  IConfirmDeleteAccountProps,
} from "../components/modals/ConfirmDeleteAccountModal";
import NotificationIndividualModal, {
  INotificationIndividualProps,
} from "../components/modals/NotificationIndividualModal";
import { TNotificationIndividual } from "./Resource";
import AddNewReferralModal, {
  IAddNewReferralModalProps,
} from "../components/modals/AddNewReferralModal";
import ConfirmRegisterRefCodeModal, {
  IConfirmRegisterRefCodeModalProps,
} from "../components/modals/ConfirmRegisterRefCodeModal";
import ConfirmTokenDeduction, {
  IConfirmTokenDeductionProps,
} from "../components/modals/ConfirmTokenDeduction";
import ConfirmInsufficientTokens, {
  IConfirmInsufficientTokensProps,
} from "../components/modals/ConfirmInsufficientTokens";
import ConfirmRefillStaminaR2eModal from "../components/modals/ConfirmRefillStaminaR2eModal";
import ConfirmRefillHPR2eModal from "../components/modals/ConfirmRefillHPR2eModal";
import LoginModal, { ILoginModalProps } from "../components/modals/LoginModal";
import SignUpModal, { ISignUpModalProps } from "../components/modals/SignUpModal";
import ForgotPasswordModal, {
  IForgotPasswordModalProps,
} from "../components/modals/ForgotPasswordModal";

export const MODALS = [
  "popup/abort-selling",
  "popup/cancel-offer",
  "popup/confirm-badge-purchase",
  "popup/confirm-character-purchase",
  "popup/confirm-equipment-purchase",
  "popup/confirm-your-claim-badge",
  "popup/confirm-your-claim-token",
  "popup/confirm-token-deduction",
  "popup/confirm-insufficient-tokens",
  "popup/connect-wallet",
  "popup/confirm-withdraw-nft",
  "popup/make-badge-offer",
  "popup/make-character-offer",
  "popup/make-equipment-offer",
  "popup/accept-offer",
  "popup/make-offer",
  "popup/open-gift-box",
  "popup/open-gift-box-success",
  "popup/selling-character",
  "popup/verification-email",
  "popup/selling-character",
  "popup/selling-equipment",
  "popup/selling-badge",
  "popup/mint-new-character",
  "popup/mint-new-character-success",
  "popup/withdraw-rewards",
  "popup/select-equipment",
  "popup/enhance-character",
  "popup/enhance-character-success",
  "popup/levelup-character",
  "popup/remove-equipment",
  "popup/upgrade-equipment",
  "popup/upgrade-equipment-success",
  "popup/confirm-refill-stamina",
  "popup/confirm-refill-hp",
  "popup/confirm-refill-stamina-r2e",
  "popup/confirm-refill-hp-r2e",
  "popup/character-list-readToEarn",
  "popup/unregistered-email",
  "popup/confirm-swap",
  "popup/select-wallet",
  "popup/select-account-sightnWallet",
  "popup/confirm-create-account",
  "popup/import-account",
  "popup/create-new-wallet",
  "popup/confirm-transaction",
  "popup/confirm-send-private-key",
  "popup/confirm-import-account",
  "popup/send-token",
  "popup/confirm-send-token",
  "popup/require-create-new-wallet",
  "popup/welcome-gift",
  "popup/warning-upload-image",
  "popup/social-email",
  "popup/my-badges",
  "popup/gift-box",
  "popup/reasons-ban",
  "popup/sync-sns",
  "popup/share-this-link",
  "popup/account-settings",
  "popup/confirm-delete-account",
  "popup/notification-individual",
  "popup/referral-code",
  "popup/confirm-register-referral-code",
  "popup/login",
  "popup/sign-up",
  "popup/forgot-password",
] as const;

export type TModal = (typeof MODALS)[number];

export type TItemType = "character" | "equipment" | "badge";

export type TModalData = {
  type?: TModal;
  title?: string;
  content?: string;
  bCloseButtonOn?: boolean;
  itemType?: TItemType;
  propsState?: unknown;
};

interface IModalInitializeObject extends TModalData {
  container?: HTMLBodyElement;
}

interface IModal extends IModalInitializeObject {
  closeHandler?: () => void;
}

class Modal implements IModal {
  protected _type?: TModal;
  protected _title?: string;
  protected _content?: string;
  protected _container?: HTMLBodyElement;
  protected _bCloseButtonOn = true;
  protected _itemType?: TItemType;
  protected _propsState?: unknown;

  static *generateFromQueue(
    queue: Array<TModalData>,
    container: HTMLElement
  ): Generator<JSX.Element | null> {
    while (queue.length > 0) {
      const modal = new Modal({ ...queue[0] });
      yield modal.renderElement(container);
    }
  }

  constructor(initializeObject: IModalInitializeObject) {
    this._type = initializeObject.type;
    this._title = initializeObject.title;
    this._content = initializeObject.content;
    this._bCloseButtonOn = initializeObject.bCloseButtonOn ?? true;
    this._itemType = initializeObject.itemType;
    this._propsState = initializeObject.propsState;
  }

  public renderElement(container: HTMLElement): JSX.Element | null {
    switch (this._type) {
      case "popup/confirm-equipment-purchase": {
        return React.createElement<IConfirmEquipmentPurchaseModalProps>(
          ConfirmEquipmentPurchaseModal,
          {
            container,
            propsState: this._propsState as TNftEquipment,
          }
        );
      }

      case "popup/confirm-character-purchase": {
        return React.createElement<IConfirmCharacterPurchaseModalProps>(
          ConfirmCharacterPurchaseModal,
          {
            container,
            propsState: this._propsState as TNftCharacter,
          }
        );
      }

      case "popup/confirm-badge-purchase": {
        return React.createElement<IConfirmBadgePurchaseModalProps>(ConfirmBadgePurchaseModal, {
          container,
          propsState: this._propsState as TNftBadge,
        });
      }

      case "popup/abort-selling": {
        return React.createElement<IAbortSellingModalProps>(AbortSellingModal, {
          container,
          propsState: this._propsState as {
            id: number;
            nftType: "Character" | "Equipment" | "Badge";
          },
        });
      }

      case "popup/make-badge-offer": {
        return React.createElement<IMakeBadgeOfferModalProps>(MakeBadgeOfferModal, {
          container,
          propsState: this._propsState as TNftBadge,
        });
      }

      case "popup/make-character-offer": {
        return React.createElement<IMakeCharacterOfferModalProps>(MakeCharacterOfferModal, {
          container,
          propsState: this._propsState as TNftCharacter,
        });
      }

      case "popup/make-equipment-offer": {
        return React.createElement<IMakeEquipmentOfferModalProps>(MakeEquipmentOfferModal, {
          container,
          itemType: this._itemType,
          propsState: this._propsState as TNftEquipment,
        });
      }

      case "popup/accept-offer": {
        return React.createElement<IAcceptOfferModalProps>(AcceptOfferModal, {
          container,
          propsState: this._propsState as IStateAcceptOfferModal,
        });
      }
      case "popup/verification-email": {
        return React.createElement<IVerificationEmailModalProps>(VerificationEmailModal, {
          container,
          propsState: this._propsState as {
            email: string;
          },
        });
      }
      case "popup/selling-character": {
        return React.createElement<ISellingCharacterModalProps>(SellingCharacterModal, {
          container,
          propsState: this._propsState as TNftCharacter,
        });
      }

      case "popup/selling-equipment": {
        return React.createElement<ISellingEquipmentModalProps>(SellingEquipmentModal, {
          container,
          propsState: this._propsState as TNftEquipment,
        });
      }

      case "popup/selling-badge": {
        return React.createElement<ISellingBadgeModalProps>(SellingBadgeModal, {
          container,
          propsState: this._propsState as TNftBadge,
        });
      }

      case "popup/connect-wallet": {
        return React.createElement<IConnectWalletModalProps>(ConnectWalletModal, {
          container,
          propsState: this._propsState as {
            isRequireCreateAccount: boolean;
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
          },
        });
      }

      case "popup/mint-new-character": {
        return React.createElement<IMintCharacterProps>(MintCharacterModal, {
          container,
          propsState: this._propsState as {
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/mint-new-character-success": {
        return React.createElement<IMintCharacterSuccessProps>(MintCharacterSuccessModal, {
          container,
          propsState: this._propsState as {
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/withdraw-rewards": {
        return React.createElement<IWithdrawRewardsModalProps>(WithdrawRewardsModal, {
          container,
        });
      }

      case "popup/confirm-your-claim-badge": {
        return React.createElement<IConfirmYourClaimBadgeModalProps>(ConfirmYourClaimBadgeModal, {
          container,
          propsState: this._propsState as TBadgesConfig,
        });
      }

      case "popup/cancel-offer": {
        return React.createElement<ICancelOfferModalProps>(CancelOfferModal, {
          container,
          propsState: this._propsState as IStateCancelOfferModal,
        });
      }

      case "popup/select-equipment": {
        return React.createElement<ISelectEquipmentModalProps>(SelectEquipmentModal, {
          container,
          propsState: this._propsState as TEquipmentState,
        });
      }

      case "popup/open-gift-box": {
        return React.createElement<IOpenGiftBoxModalProps>(OpenGiftBoxModal, {
          container,
          propsState: this._propsState as TGiftBox,
        });
      }

      case "popup/open-gift-box-success": {
        return React.createElement<IOpenGiftBoxSuccessProps>(OpenGiftBoxSuccessModal, {
          container,
          propsState: this._propsState as TEquipmentReceive,
        });
      }

      case "popup/enhance-character": {
        return React.createElement<IEnhanceCharacterModalProps>(EnhanceCharacterModal, {
          container,
          propsState: this._propsState as {
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/enhance-character-success": {
        return React.createElement<IEnhanceCharacterSuccessProps>(EnhanceCharacterSuccessModal, {
          container,
          propsState: this._propsState as {
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/levelup-character": {
        return React.createElement<ILevelUpCharacterModalProps>(LevelUpCharacterModal, {
          container,
          propsState: this._propsState as TLevel,
        });
      }
      case "popup/remove-equipment": {
        return React.createElement<IConfirmRemoveEquipmentModalProps>(ConfirmRemoveEquipmentModal, {
          container,
          propsState: this._propsState as {
            nftCharacterId: number;
            nftEquipmentId: string | number;
          },
        });
      }

      case "popup/confirm-withdraw-nft": {
        return React.createElement<IConfirmWithdrawNftProps>(ConfirmWithdrawNft, {
          container,
        });
      }

      case "popup/upgrade-equipment": {
        return React.createElement<IUpgradeEquipmentModalProps>(UpgradeEquipmentModal, {
          container,
          propsState: this._propsState as {
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/upgrade-equipment-success": {
        return React.createElement<IUpgradeEquipmentSuccessModalProps>(
          UpgradeEquipmentSuccessModal,
          {
            container,
            propsState: this._propsState as {
              onCloseHandler?: () => void;
            },
          }
        );
      }
      case "popup/confirm-refill-stamina": {
        return React.createElement<IConfirmRefillStaminaModal>(ConfirmRefillStaminaModal, {
          container,
          propsState: this._propsState as {
            curStamina: string;
          },
        });
      }
      case "popup/confirm-refill-stamina-r2e": {
        return React.createElement<IConfirmRefillStaminaModal>(ConfirmRefillStaminaR2eModal, {
          container,
          propsState: this._propsState as {
            curStamina: string;
          },
        });
      }

      case "popup/confirm-your-claim-token": {
        return React.createElement<IConfirmYourClaimTokenModalProps>(ConfirmYourClaimTokenModal, {
          container,
          propsState: this._propsState as {
            amount: string;
            asset: ETypeUpdateRequest;
            networkClaim: number;
            isWebtoonAuthor?: boolean;
            setIsRefeshWidhrawHistory?: Function;
          },
        });
      }

      case "popup/confirm-token-deduction": {
        return React.createElement<IConfirmTokenDeductionProps>(ConfirmTokenDeduction, {
          container,
          propsState: this._propsState as {
            episodeId: number;
            tokenType: EToken_Type;
            amount: string;
            redirectUrl?: string;
          },
        });
      }

      case "popup/confirm-insufficient-tokens": {
        return React.createElement<IConfirmInsufficientTokensProps>(ConfirmInsufficientTokens, {
          container,
          propsState: this._propsState as {
            redirectUrl: string;
          },
        });
      }

      case "popup/character-list-readToEarn": {
        return React.createElement<ICharacterListReadToEarnModalProps>(
          CharacterListReadToEarnModal,
          {
            container,
          }
        );
      }
      case "popup/unregistered-email": {
        return React.createElement<ICheckRegisteredEmailToomicModalProps>(
          CheckRegisteredEmailToomicModal,
          {
            container,
          }
        );
      }

      case "popup/confirm-swap": {
        return React.createElement<IConfirmSwapModalProps>(ConfirmSwapModal, {
          container,
          propsState: this._propsState as {
            transferFromGlobalCoin: boolean;
            amount: string;
            srtValue: string;
            asset: ETypeUpdateRequest;
            networkClaim: number;
          },
        });
      }

      case "popup/warning-upload-image": {
        return React.createElement<IWarningUploadModalProps>(WarningUploadModal, {
          container,
          propsState: this._propsState as {
            setIsDirty: (isDirty: boolean) => void;
          },
        });
      }

      case "popup/select-wallet": {
        return React.createElement<ISelectWalletModalProps>(SelectWalletModal, {
          container,
        });
      }

      case "popup/select-account-sightnWallet": {
        return React.createElement<ISelectAccountSightnWalletModalProps>(
          SelectAccountSightnWalletModal,
          { container }
        );
      }

      case "popup/confirm-create-account": {
        return React.createElement<IConfirmCreateAccountModalProps>(ConfirmCreateAccountModal, {
          container,
          propsState: this._propsState as {
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
          },
        });
      }

      case "popup/import-account": {
        return React.createElement<IImportAccountModalProps>(ImportAccountModal, {
          container,
          propsState: this._propsState as {
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
            popupAfterCancel?: boolean;
          },
        });
      }

      case "popup/create-new-wallet": {
        return React.createElement<ICreateNewWalletModalProps>(CreateNewWalletModal, {
          container,
          propsState: this._propsState as {
            publicKey: string;
            privateKey: string;
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
          },
        });
      }

      case "popup/confirm-transaction": {
        return React.createElement<IConfirmTransactionModalProps>(ConfirmTransaction, {
          container,
          propsState: this._propsState as {
            typeTransaction: string;
            id?: number;
            filtersTransferNfts?: TNftUndepositQuery;
            handleSetIsApproveForAll?: () => void;
            handleApproveToken?: () => void;
            amountToApprove?: ethers.BigNumber;
            args?: (string | number | ethers.BigNumber | undefined)[];
          },
        });
      }

      case "popup/confirm-send-private-key": {
        return React.createElement<IConfirmSendPrivateKeyModalProps>(ConfirmSendPrivateKey, {
          container,
          propsState: this._propsState as {
            privateKey: string;
            email: string;
            signature: string;
            publicKey?: string;
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
          },
        });
      }

      case "popup/confirm-import-account": {
        return React.createElement<IConfirmImportAccountModalProps>(ConfirmImportAccountModal, {
          container,
          propsState: this._propsState as {
            privateKey: string;
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
            popupAfterCancel?: boolean;
          },
        });
      }

      case "popup/send-token": {
        return React.createElement<ISendTokenModalProps>(SendTokenModal, {
          container,
          propsState: this._propsState as {
            networkToken: string;
            balanceOfNetwork: string;
            chainId: string;
            balanceSGT: string;
          },
        });
      }

      case "popup/confirm-send-token": {
        return React.createElement<IConfirmSendTokenProps>(ConfirmSendTokenModal, {
          container,
          propsState: this._propsState as {
            address: string;
            gas: string;
            amount: string;
            amountToken: string;
            networkToken: string;
            valueAssetToken: string;
          },
        });
      }

      case "popup/require-create-new-wallet": {
        return React.createElement<IRequireCreateNewWalletModalProps>(RequireCreateNewWalletModal, {
          container,
          propsState: this._propsState as {
            bCloseBtn?: boolean;
            bBlockClickBGCloseModal?: boolean;
          },
        });
      }

      case "popup/confirm-refill-hp": {
        return React.createElement<IConfirmRefillHPModalProps>(ConfirmRefillHPModal, {
          container,
          propsState: this._propsState as {
            currentHP: string;
          },
        });
      }

      case "popup/confirm-refill-hp-r2e": {
        return React.createElement<IConfirmRefillHPModalProps>(ConfirmRefillHPR2eModal, {
          container,
          propsState: this._propsState as {
            currentHP: string;
          },
        });
      }

      case "popup/welcome-gift": {
        return React.createElement<IWelcomeGiftModalProps>(WelcomeGiftModal, {
          container,
        });
      }

      case "popup/social-email": {
        return React.createElement<IWelcomeGiftModalProps>(SocialEmailModal, {
          container,
        });
      }

      case "popup/my-badges": {
        return React.createElement<IMyBadgeModalProps>(MyBadgesModal, {
          container,
          // propsState: this._propsState as {
          //     idBadges: string | number;
          // },
        });
      }

      case "popup/gift-box": {
        return React.createElement<IGiftBoxModalProps>(GiftBoxModal, {
          container,
        });
      }

      case "popup/reasons-ban": {
        return React.createElement<IReasonsBanModalProps>(ReasonsBanModal, {
          container,
          propsState: this._propsState as {
            reasons: string;
          },
        });
      }

      case "popup/sync-sns": {
        return React.createElement<ISyncSNSModalProps>(SyncSNSModal, {
          container,
        });
      }

      case "popup/share-this-link": {
        return React.createElement<IShareLinkModalProps>(ShareLinkModal, {
          container,
          propsState: this._propsState as {
            linkUrl: string;
          },
        });
      }

      case "popup/account-settings": {
        return React.createElement<IAccountSettingModalProps>(AccountSettingModal, {
          container,
        });
      }

      case "popup/confirm-delete-account": {
        return React.createElement<IConfirmDeleteAccountProps>(ConfirmDeleteAccountModal, {
          container,
          propsState: this._propsState as {
            comment: string;
          },
        });
      }

      case "popup/notification-individual": {
        return React.createElement<INotificationIndividualProps>(NotificationIndividualModal, {
          container,
          propsState: this._propsState as TNotificationIndividual,
        });
      }
      case "popup/referral-code": {
        return React.createElement<IAddNewReferralModalProps>(AddNewReferralModal, {
          container,
          propsState: this._propsState as {
            ref?: string;
          },
        });
      }

      case "popup/confirm-register-referral-code": {
        return React.createElement<IConfirmRegisterRefCodeModalProps>(ConfirmRegisterRefCodeModal, {
          container,
          propsState: this._propsState as {
            refCode: string;
          },
        });
      }

      case "popup/login": {
        return React.createElement<ILoginModalProps>(LoginModal, {
          container,
          propsState: this._propsState as {
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/sign-up": {
        return React.createElement<ISignUpModalProps>(SignUpModal, {
          container,
          propsState: this._propsState as {
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }

      case "popup/forgot-password": {
        return React.createElement<IForgotPasswordModalProps>(ForgotPasswordModal, {
          container,
          propsState: this._propsState as {
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }

      default:
        return null;
    }
  }

  public get container(): HTMLBodyElement | undefined {
    return this._container;
  }

  public set container(v: HTMLBodyElement | undefined) {
    this._container = v;
  }

  public get type(): TModal | undefined {
    return this._type;
  }

  public set type(v: TModal | undefined) {
    this._type = v;
  }

  public get title(): string | undefined {
    return this._title;
  }

  public set title(v: string | undefined) {
    this._title = v;
  }

  public get content(): string | undefined {
    return this._content;
  }

  public set content(v: string | undefined) {
    this._content = v;
  }

  public get bCloseButtonOn(): boolean {
    return this._bCloseButtonOn;
  }

  public set bCloseButtonOn(v: boolean) {
    this._bCloseButtonOn = v;
  }
}

export default Modal;
