import AppButton from "@/components/base/AppButton";

const SubscriptionEmpty = () => {
  return (
    <div>
      <div className="bg-tertiary/8 h-[251px] rounded-lg flex justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-[5px]">
          <div className="text-huge font-bold text-primary2">
            No Subscription in Use
          </div>
          <div className="text-huge font-medium text-secondary/60">
            Activate Subscription
          </div>
        </div>
      </div>
      <AppButton className="max-w-[500px] w-full mx-auto mt-[50px]">
        Explore All Plans
      </AppButton>
    </div>
  );
};

export default SubscriptionEmpty;
