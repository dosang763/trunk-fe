const NotFoundComponent = () => {
  return (
    <div className="w-full h-[100vh] flex justify-center items-center font-sans">
      <h1 className="inline-block mr-[20px] pr-[23px] text-[24px] font-[500] leading-[49px] border-r-[1px] border-[#0000004d]">
        404
      </h1>
      <h2 className="text-[14px] font-[400] leading-[49px] m-0 p-0">
        This page could not be found.
      </h2>
    </div>
  );
};

export default NotFoundComponent;
