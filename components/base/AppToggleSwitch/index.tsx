interface AppToggleSwitchProps {
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const AppToggleSwitch = ({ checked, onChange }: AppToggleSwitchProps) => {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />
      <div
        className="flex items-center relative w-10 h-3 
      bg-charcoal-gray rounded-full peer peer-checked:after:translate-x-full 
      rtl:peer-checked:after:-translate-x-full
      after:content-['R'] after:font-bold after:text-[10px] after:text-white after:text-center
      after:leading-[100%] after:flex after:items-center after:justify-center
      after:absolute after:top-1/2 after:-translate-y-1/2 
      after:bg-charcoal-gray after:border-charcoal-gray after:border 
      after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary peer-checked:after:bg-primary peer-checked:after:border-primary
      after:shadow-1"
      ></div>
    </label>
  );
};

export default AppToggleSwitch;
