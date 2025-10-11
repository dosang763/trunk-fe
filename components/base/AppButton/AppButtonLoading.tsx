import AppButton, { AppButtonProps } from ".";

interface AppButtonLoadingProps extends AppButtonProps {
  loading?: boolean;
  loadingText?: React.ReactNode;
  iconLoading?: React.ReactNode | boolean;
  className?: string;
}
const AppButtonLoading = ({
  loading,
  children,
  loadingText = "Loading...",
  className,
  ...rest
}: AppButtonLoadingProps) => {
  return (
    <AppButton type={"submit"} {...rest} disabled={loading} className={className}>
      {loading ? loadingText : children}
    </AppButton>
  );
};

export default AppButtonLoading;
