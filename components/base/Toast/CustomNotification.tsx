import { ToastContentProps } from "react-toastify";
// import CloseIcon from "src/assets/icons/CloseIcon";

type CustomNotificationProps = ToastContentProps<{
  title: string;
  content: string;
}>;

const CustomNotification = ({
  closeToast,
  data,
  // toastProps,
}: CustomNotificationProps) => {
  // const isColored = toastProps.theme === "colored";

  return (
    <div className="flex flex-col w-full gap-0.5">
      <h3 className="text-lg font-bold">{data.title}</h3>
      <div className="flex items-center justify-between">
        <p className="text-base font-normal">{data.content}</p>
        <button className="" onClick={closeToast}>
          {/* <CloseIcon /> */}
        </button>
      </div>
    </div>
  );
};

export default CustomNotification;
