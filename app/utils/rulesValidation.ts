import { useContext, useMemo } from "react";
import AppContext from "../contexts/AppContext";
import methods from "validator";
import { TObject, TRule } from "../classes/Validator";

export const PASSWORD_REGEX = /^(?=.*?[A-Z])(?=.*?[0-9])(?=.*?[#!@$%^&*()]).{8,}$/;

export const matchPassword = (value: string, field: string, state: TObject) =>
  state[field] === value;

export const securityPassword = (password: string) => {
  return password.match(PASSWORD_REGEX) === null;
};

export const useRules = () => {
  const {
    state: { lang },
  } = useContext(AppContext);

  const rules: TRule[] = useMemo(() => {
    return [
      {
        field: "newPassword",
        type: "requireNewPassword",
        method: methods.isEmpty,
        when: false,
        message: lang["comp/this-field-is-required"] || "",
      },
      {
        field: "newPassword",
        type: "securityNewPassword",
        method: securityPassword,
        when: false,
        message: lang["comp/the-password-does-not-meet"] || "",
      },
      {
        field: "confirmPassword",
        type: "requireConfirmPassword",
        method: methods.isEmpty,
        when: false,
        message: lang["comp/this-field-is-required"] || "",
      },
      {
        field: "confirmPassword",
        type: "confirmPasswordNotMatch",
        method: matchPassword,
        when: true,
        args: ["newPassword"],
        message: lang["comp/password-do-not-match"] || "",
      },
    ];
  }, [lang]);

  return { rules };
};
