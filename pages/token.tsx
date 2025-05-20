import DefaultLayout from "../app/components/layouts/DefaultLayout";
import TokenComponent from "../app/components/TokenComponent";

const Token = () => {
  return (
    <DefaultLayout title="Token" description="Token" bHeaderAlwaysOnTop>
      <TokenComponent />
    </DefaultLayout>
  );
};

export default Token;
