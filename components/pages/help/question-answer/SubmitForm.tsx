import AppInput from "@/components/base/AppInput";
import AppInputTextArea from "@/components/base/AppInput/AppInputTextArea";
import AppSelectBox from "@/components/base/AppSelectBox";
import AppUploadFileSection from "@/components/common/upload-file/AppUploadFileSection";

const SubmitForm = () => {
  return (
    <div className="max-w-full lg:max-w-2/3 flex flex-col gap-[30px]">
      <AppSelectBox
        label="How can we help?"
        options={[
          { value: "1", label: "1" },
          { value: "2", label: "2" },
        ]}
        className="w-full"
      ></AppSelectBox>
      <AppInput
        label="Subject"
        required
        variant="outlined"
        placeholder="Please enter a title"
        className="w-full"
        classNameInput="py-3 leading-6"
      />
      <AppInputTextArea
        label="Please enter your question"
        required
        placeholder="Please enter your question"
        hintMessage="In order to best help, please enter as many details as you can. This should include troubleshooting steps you've already taken, as well as screenshots of any error messages."
      />
      <AppUploadFileSection id="banner-upload" label="Attachments(optional)" />
    </div>
  );
};

export default SubmitForm;
