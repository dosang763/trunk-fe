import MyPlan from "./MyPlan";
import PaymentHistory from "./PaymentHistory";
import SubscriptionEmpty from "./SubscriptionEmpty";

const ManageSubscription = () => {
  const isHasSubscription = true;
  return (
    <div className="container max-w-8xl mx-auto px-5 pt-5 pb-[100px] sm:pt-[30px] flex flex-col gap-5">
      {isHasSubscription ? (
        <>
          <MyPlan />
          <PaymentHistory />
        </>
      ) : (
        <SubscriptionEmpty />
      )}
    </div>
  );
};

export default ManageSubscription;
