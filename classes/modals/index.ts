import React, { JSX } from "react";
import LoginModal, {
  ILoginModalProps,
} from "@/components/common/modals/LoginModal";
import SignUpModal, {
  ISignUpModalProps,
} from "@/components/common/modals/SignUpModal";
import VerificationEmailModal, {
  IVerificationEmailModalProps,
} from "@/components/common/modals/VerificationEmailModal";
import ForgotPasswordModal, {
  IForgotPasswordModalProps,
} from "@/components/common/modals/ForgotPasswordModal";
import SubscriptionModal, {
  ISubscriptionModalProps,
} from "@/components/common/modals/SubscriptionModal";
import FilterOptionByModal, {
  IFilterOption,
  IFilterOptionByModalProps,
} from "@/components/common/modals/FilterOptionByModal";
import ConfirmModal, {
  IConfirmModalProps,
} from "@/components/common/modals/ConfirmModal";
import GoodbyeModal, {
  IGoodbyeModalProps,
} from "@/components/common/modals/GoodbyeModal";
import ExpiredResetPasswordModal, {
  IExpiredResetPasswordModalProps,
} from "@/components/common/modals/ExpiredResetPasswordModal";
import ResetPasswordSuccessModal, {
  IResetPasswordSuccessModalProps,
} from "@/components/common/modals/ResetPasswordSuccessModal";
import ResetPasswordModal, {
  IResetPasswordModalProps,
} from "@/components/common/modals/ResetPasswordModal";
import AlertLoginComicsModal, {
  IAlertLoginComicsModalProps,
} from "@/components/common/modals/AlertLoginComicsModal";
import WelcomeBackLoginModal, {
  IWelcomeBackLoginModalProps,
} from "@/components/common/modals/WelcomeBackLoginModal";
import AdultVerificationModal, {
  IAdultVerificationModalProps,
} from "@/components/common/modals/AdultVerificationModal";
import CookieSettingsModal, {
  ICookieSettingsModalProps,
} from "@/components/common/modals/CookieSettingsModal";
import NotificationIndividualModal, {
  INotificationIndividualProps,
  TNotificationIndividualState,
} from "@/components/common/modals/NotificationIndividualModal";
import CancelSubscriptionModal, {
  ICancelSubscriptionModalProps,
} from "@/components/common/modals/CancelSubscriptionModal";
import CancelSubscriptionSuccessModal, {
  ICancelSubscriptionSuccessModalProps,
} from "@/components/common/modals/CancelSubscriptionSuccessModal";
import LastEpisodeModal, {
  ILastEpisodeModalProps,
} from "@/components/common/modals/LastEpisodeModal";
import CompactSubscriptionModal, {
  ICompactSubscriptionModalProps,
} from "@/components/common/modals/CompactSubscriptionModal";

export const MODALS = [
  "popup/login",
  "popup/sign-up",
  "popup/forgot-password",
  "popup/verification-email",
  "popup/subscription",
  "popup/compactSubscription",
  "popup/filter-option-by",
  "popup/confirm",
  "popup/goodbye-now",
  "popup/expired-reset-password",
  "popup/reset-password-success",
  "popup/reset-password",
  "popup/alert-login-comics",
  "popup/welcome-back-login",
  "popup/adult-verification",
  "popup/cookie-settings",
  "popup/notification-individual",
  "popup/cancel-subscription",
  "popup/cancel-subscription-success",
  "popup/last-episode",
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
      case "popup/verification-email": {
        return React.createElement<IVerificationEmailModalProps>(
          VerificationEmailModal,
          {
            container,
            propsState: this._propsState as {
              email: string;
            },
          }
        );
      }
      case "popup/forgot-password": {
        return React.createElement<IForgotPasswordModalProps>(
          ForgotPasswordModal,
          {
            container,
            propsState: this._propsState as {
              onConfirmHandler?: () => void;
              onCloseHandler?: () => void;
            },
          }
        );
      }
      case "popup/subscription": {
        return React.createElement<ISubscriptionModalProps>(SubscriptionModal, {
          container,
        });
      }
      case "popup/compactSubscription": {
        return React.createElement<ICompactSubscriptionModalProps>(
          CompactSubscriptionModal,
          {
            container,
            propsState: this._propsState as {
              onCloseHandler?: () => void;
            },
          }
        );
      }
      case "popup/filter-option-by": {
        return React.createElement<IFilterOptionByModalProps>(
          FilterOptionByModal,
          {
            container,
            propsState: this._propsState as {
              list: IFilterOption[];
              title: string;
              checked: IFilterOption["value"];
              defaultChecked?: string;
              onConfirmHandler?: (value: IFilterOption["value"]) => void;
              onCloseHandler?: () => void;
            },
          }
        );
      }
      case "popup/confirm": {
        return React.createElement<IConfirmModalProps>(ConfirmModal, {
          container,
          propsState: this._propsState as {
            title: string;
            description: string;
            cancelText?: string;
            confirmText?: string;
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }
      case "popup/goodbye-now": {
        return React.createElement<IGoodbyeModalProps>(GoodbyeModal, {
          container,
          propsState: this._propsState as {
            onConfirmHandler?: () => void;
            onCloseHandler?: () => void;
          },
        });
      }
      case "popup/expired-reset-password": {
        return React.createElement<IExpiredResetPasswordModalProps>(
          ExpiredResetPasswordModal,
          {
            container,
          }
        );
      }
      case "popup/reset-password-success": {
        return React.createElement<IResetPasswordSuccessModalProps>(
          ResetPasswordSuccessModal,
          {
            container,
          }
        );
      }
      case "popup/reset-password": {
        return React.createElement<IResetPasswordModalProps>(
          ResetPasswordModal,
          {
            container,
            propsState: this._propsState as {
              token: string;
              email: string;
            },
          }
        );
      }
      case "popup/alert-login-comics": {
        return React.createElement<IAlertLoginComicsModalProps>(
          AlertLoginComicsModal,
          {
            container,
          }
        );
      }
      case "popup/welcome-back-login": {
        return React.createElement<IWelcomeBackLoginModalProps>(
          WelcomeBackLoginModal,
          {
            container,
          }
        );
      }
      case "popup/adult-verification": {
        return React.createElement<IAdultVerificationModalProps>(
          AdultVerificationModal,
          {
            container,
            propsState: this._propsState as {
              onConfirmHandler?: () => void;
              onCancelHandler?: () => void;
            },
          }
        );
      }
      case "popup/cookie-settings": {
        return React.createElement<ICookieSettingsModalProps>(
          CookieSettingsModal,
          {
            container,
          }
        );
      }
      case "popup/notification-individual": {
        return React.createElement<INotificationIndividualProps>(
          NotificationIndividualModal,
          {
            container,
            propsState: this._propsState as TNotificationIndividualState,
          }
        );
      }

      case "popup/cancel-subscription": {
        return React.createElement<ICancelSubscriptionModalProps>(
          CancelSubscriptionModal,
          {
            container,
            propsState: this._propsState as {
              onConfirmHandler?: () => void;
            },
          }
        );
      }
      case "popup/cancel-subscription-success": {
        return React.createElement<ICancelSubscriptionSuccessModalProps>(
          CancelSubscriptionSuccessModal,
          {
            container,
          }
        );
      }

      case "popup/last-episode": {
        return React.createElement<ILastEpisodeModalProps>(LastEpisodeModal, {
          container,
          propsState: this._propsState as {
            title: string;
            description: string;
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
