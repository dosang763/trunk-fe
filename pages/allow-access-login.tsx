import classNames from "classnames";
import { NextPage } from "next";
import { useCallback, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../app/classes/Storage";
import { Button } from "../app/components/bases/Button";
import { Input } from "../app/components/bases/Input";
import { useAuthentication } from "../app/hooks/authentication";

const AllowAccessLogin: NextPage = () => {
  const bAuthenticated = useAuthentication(false);
  const [keyAllowAccessLogin, setKeyAllowAccessLogin] = useState<string>("");

  const handleChageKey = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyAllowAccessLogin(event.target.value);
  }, []);

  const handleSaveKeyAccess = useCallback(() => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.keyAllowAccessLogin,
      JSON.stringify(keyAllowAccessLogin),
    );
    setKeyAllowAccessLogin("");
  }, [keyAllowAccessLogin]);

  return !bAuthenticated ? (
    <div className="relative min-w-screen min-h-screen flex flex-col justify-center items-center">
      <Input
        type="text"
        placeholder="Enter key to access"
        value={keyAllowAccessLogin}
        maxLength={100}
        className={classNames("px-[40px] w-1/4")}
        onChange={handleChageKey}
        autoComplete="off"
      />
      <Button
        className="contained-primary btn-lg font-bold text-white mt-4"
        onClick={handleSaveKeyAccess}
      >
        Confirm
      </Button>
    </div>
  ) : null;
};

export default AllowAccessLogin;
