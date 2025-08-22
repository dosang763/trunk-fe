import { Link } from "@/i18n/routing";

export const TermsAgreement = () => {
  return (
    <div className="text-tiny leading-[130%] text-secondary/30 text-center dark:text-neutral-gray8/30">
      By creating an account, I agree to the{" "}
      <Link href="#">Terms of Service</Link> and{" "}
      <Link href="#">Privacy Policy</Link>. of SmileToon
    </div>
  );
};
