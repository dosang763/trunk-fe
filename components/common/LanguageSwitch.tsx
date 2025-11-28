const LanguageSwitch = ({ ...props }) => {
  return (
    // <Box component="label"> replaced with <label>
    <label className="inline-flex relative items-center cursor-pointer">
      {/* 
        CustomizedSwitch replaced by an input with Tailwind classes.
        - `peer` marks the element for other elements to react to.
        - `appearance-none` removes the default checkbox UI.
        - `before:*` and `after:*` style the track and the thumb.
        - `peer-checked:*` changes styles when checked.
      */}
      <input
        type="checkbox"
        className="
          peer
          appearance-none
          p-0 m-0
          w-[5em] h-[2.5em] rounded-[2em]
          bg-gray-300
          focus:outline-none focus:ring-2 focus:ring-blue-400
          shadow-inner
          cursor-pointer
          
          relative
          transition-colors duration-300
          
          before:content-['']
          before:absolute
          before:w-full
          before:h-full
          before:rounded-[2em]
          before:bg-gray-300

          after:content-['']
          after:absolute
          after:w-[1.75em]
          after:h-[1.75em]
          after:top-[0.375em]
          after:left-[0.375em]
          after:rounded-full
          after:bg-white
          after:z-[2]
          after:transition-transform
          after:duration-300
          after:ease-[cubic-bezier(0.76,0.05,0.24,0.95)]

          peer-checked:bg-blue-600
          peer-checked:after:translate-x-[2.5em]
        "
        {...props}
      />

      {/* 
        <Typography component="span"> replaced with <span>.
        - `peer-checked:*` classes change the span styles when the input (peer) is checked.
      */}
      <span
        className="
          absolute
          text-white font-bold
          top-1/2 -translate-y-1/2
          text-sm
          select-none
          
          right-[0.6em]
          opacity-100
          
          transition-opacity transition-transform duration-150 delay-150
          
          peer-checked:opacity-0
          peer-checked:-translate-x-2
          peer-checked:scale-75
        "
      >
        EN
      </span>
      <span
        className="
          absolute
          text-white font-bold
          top-1/2 -translate-y-1/2
          text-sm
          select-none

          left-[0.75em]
          opacity-0
          scale-75

          transition-opacity transition-transform duration-150

          peer-checked:opacity-100
          peer-checked:translate-x-0
          peer-checked:scale-100
          peer-checked:delay-150
        "
      >
        VN
      </span>
    </label>
  );
};

export default LanguageSwitch;
