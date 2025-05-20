const CircleTimerR2E = ({
  duration,
  timeRemaining,
}: {
  duration: number;
  timeRemaining: number;
}) => {
  return (
    <div className={"cursor-pointer flex items-center justify-center w-[55px] h-[55px]"}>
      <div className="relative w-[55px] h-[55px] flex items-center justify-center rounded-full border-[2px] border-[#F9E0E1] shadow shadow-[1px] shadow-[#F9E0E1]">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="10"
            className="text-white"
            fill="#F9E0E1"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth={timeRemaining === 0 ? 0 : 10}
            className="text-red-500"
            stroke-linecap="round"
            fill="none"
            style={{
              strokeDasharray: `${(timeRemaining / duration) * 283} 283`,
              transition: "all 1s linear",
            }}
          />
        </svg>
        <div className="absolute inset-0 w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-[16px] leading-[16px] font-semibold">{timeRemaining}</div>
            <div className="text-[11px] leading-[11px] font-medium">sec</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircleTimerR2E;
