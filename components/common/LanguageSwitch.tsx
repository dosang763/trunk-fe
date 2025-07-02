const LanguageSwitch = ({ ...props }) => {
  return (
    // <Box component="label"> được thay bằng <label>
    <label className="inline-flex relative items-center cursor-pointer">
      {/* 
        CustomizedSwitch được thay bằng input với các class Tailwind.
        - `peer` để đánh dấu đây là element sẽ được các element khác "lắng nghe".
        - `appearance-none` để loại bỏ giao diện mặc định của checkbox.
        - `before:*` và `after:*` để tạo kiểu cho phần "đường ray" và "nút trượt".
        - `peer-checked:*` để thay đổi style khi được check.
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
        <Typography component="span"> được thay bằng <span>.
        - Các class `peer-checked:*` sẽ thay đổi style của span này
          khi input (peer) ở trạng thái checked.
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
