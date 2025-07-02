import AppButton, { AppButtonProps } from ".";

interface AppButtonLoadingProps extends AppButtonProps {
  loading?: boolean;
  loadingText?: React.ReactNode;
  iconLoading?: React.ReactNode | boolean;
}
const AppButtonLoading = ({
  loading,
  children,
  loadingText = "Loading...",
  ...rest
}: AppButtonLoadingProps) => {
  return (
    <AppButton {...rest} disabled={loading}>
      {loading ? loadingText : children}
    </AppButton>
  );
};

export default AppButtonLoading;
