"use client";

import ChevronRight1 from "@/public/icons/chevron-right1.svg";

import AppButton from "@/components/base/AppButton/index";
import AppInput from "@/components/base/AppInput/index";
import AppInputPassword from "@/components/base/AppInputPassword/index";
import AppLink from "@/components/base/AppLink/index";
import AppSelect from "@/components/base/AppSelect/index";
import AppMultiSelect from "@/components/base/AppSelect/AppMultiSelect";
import AppPagination from "@/components/common/AppPagination";

import { useState } from "react";
import AppCountdown from "@/components/base/AppCountdown/index";
import AppInputTextArea from "@/components/base/AppInput/AppInputTextArea";
import { isProdMode } from "@/constants/env";
import { notFound } from "next/navigation";
import { toastError, toastSuccess } from "@/components/base/Toast/index";
import LanguageSwitch from "@/components/common/LanguageSwitch";
import AppToggleSwitch from "@/components/base/AppToggleSwitch";
import DrawerMenu from "@/layouts/DrawerMenu";
import { Popover, Whisper } from "rsuite";
import { useTranslations } from "next-intl";
import useAccessibility from "@/hooks/useAccessibility";
import SwitchLocaleOld from "@/layouts/SwitchLocaleOld";
import AppSelectBox1 from "@/components/base/AppSelectBox/index1";
import AppSelectBox from "@/components/base/AppSelectBox";

// const t = await getTranslations("cancellation_policy"); //for client
const UiKit = () => {
  const { languageName, theme, openModalLocale, toggleThemeMode } =
    useAccessibility();

  const [selected, setSelected] = useState<string[]>([]);
  const [selected2, setSelected2] = useState<string>("");
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);

  const t = useTranslations("common");
  const [value, setValue] = useState("1");

  if (isProdMode) return notFound();

  return (
    <div className="container mx-auto px-4 py-10">
      <AppSelectBox
        options={[
          { value: "1", label: "1" },
          { value: "2", label: "2" },
        ]}
        value={value}
        onChange={(value) => setValue(value as string)}
      ></AppSelectBox>
      Value: {value}
      <AppButton
        onClick={() => {
          setValue((prev) => (prev === "2" ? "1" : "2"));
        }}
      >
        Toggle random
      </AppButton>
      <h1 className="mb-5 font-bold dark:text-primary">Montserrat</h1>
      <h1>Typography:</h1>
      <div className="flex flex-row justify-between">
        <div className="flex flex-col">
          <h1 className="font-light">h1. Heading</h1>
          <h2 className="font-light">h2. Heading</h2>
          <div className="font-light text-huge">Body Huge</div>
          <div className="font-light text-lg">Body Large</div>
          <div className="font-light text-base">Body Medium</div>
          <div className="font-light text-sm">Body Small</div>
          <div className="font-light text-tiny">Body Tiny</div>
        </div>
        <div className="flex flex-col">
          <h1 className="font-normal">h1. Heading</h1>
          <h2 className="font-normal">h2. Heading</h2>
          <div className="font-normal text-huge">Body Huge</div>
          <div className="font-normal text-lg">Body Large</div>
          <div className="font-normal text-base">Body Medium</div>
          <div className="font-normal text-sm">Body Small</div>
          <div className="font-normal text-tiny">Body Tiny</div>
        </div>
        <div className="flex flex-col">
          <h1 className="font-medium">h1. Heading</h1>
          <h2 className="font-medium">h2. Heading</h2>
          <div className="font-medium text-huge">Body Huge</div>
          <div className="font-medium text-lg">Body Large</div>
          <div className="font-medium text-base">Body Medium</div>
          <div className="font-medium text-sm">Body Small</div>
          <div className="font-medium text-tiny">Body Tiny</div>
        </div>
        <div className="flex flex-col">
          <h1 className="font-bold">h1. Heading</h1>
          <h2 className="font-bold">h2. Heading</h2>
          <div className="font-bold text-huge">Body Huge</div>
          <div className="font-bold text-lg">Body Large</div>
          <div className="font-bold text-base">Body Medium</div>
          <div className="font-bold text-sm">Body Small</div>
          <div className="font-bold text-tiny">Body Tiny</div>
        </div>
      </div>
      <AppSelect
        label={"Label"}
        placeholder="Select"
        value={selected2}
        options={[
          { value: "1", label: "1" },
          { value: "2", label: "2" },
        ]}
        onChange={(e) => setSelected2(e)}
        required
      />
      <AppMultiSelect
        label="Label"
        value={selected}
        onChange={(value) => {
          setSelected(value);
        }}
        options={[
          { group: "Spa" },
          { value: "1", label: "1" },
          { value: "2", label: "2" },
          { group: "Hair" },
          { value: "3", label: "3" },
          { value: "4", label: "4" },
        ]}
        required
      />
      <h1 className="mt-7">I18n:</h1>
      <div>{t("hello_world", {})}</div>
      <h1 className="mt-7">Modal:</h1>
      <div>
        <div>123</div>
        <div>
          <Whisper
            trigger="click"
            placement="bottomEnd"
            speaker={
              <Popover arrow={false} title="Title" className="abc mt-0!">
                <p>This is a Popover </p>
              </Popover>
            }
          >
            <button>Click me</button>
          </Whisper>
        </div>
      </div>
      <h1 className="mt-7">Select locale:</h1>
      <SwitchLocaleOld />
      <div
        className="w-full md:w-fit rounded-[5px] py-2 px-3.5 border border-secondary/30 flex flex-row items-center justify-between md:justify-start cursor-pointer select-none text-btn-base font-medium"
        onClick={openModalLocale}
      >
        {languageName} <ChevronRight1 />
      </div>
      <h1 className="mt-7">Navigation:</h1>
      <div>
        Theme:{" "}
        <AppButton onClick={toggleThemeMode} size="s">
          {theme}
        </AppButton>
      </div>
      <h1 className="mt-7">Navigation:</h1>
      <div className="flex flex-row gap-2 items-start h-14">
        <AppLink to={"/ui-kit"}>Link</AppLink>
        <AppLink
          to={"/ui-kit"}
          activeClassName="text-primary border-b-2 border-primary font-extrabold leading-6 uppercase"
        >
          Active
        </AppLink>
      </div>
      <h1 className="mt-7">Button:</h1>
      <div className="flex flex-row gap-2 items-end">
        <AppButton variant="contained" size="l" color="primary">
          Primary
        </AppButton>
        <AppButton variant="contained" size="m" color="primary">
          Primary
        </AppButton>
        <AppButton variant="contained" size="s" color="primary">
          Primary
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-4">
        <AppButton variant="contained" size="l" color="secondary">
          Secondary
        </AppButton>
        <AppButton variant="contained" size="m" color="secondary">
          Secondary
        </AppButton>
        <AppButton variant="contained" size="s" color="secondary">
          Secondary
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-4">
        <AppButton variant="contained" size="l" color="tertiary">
          Tertiary
        </AppButton>
        <AppButton variant="contained" size="m" color="tertiary">
          Tertiary
        </AppButton>
        <AppButton variant="contained" size="s" color="tertiary">
          Tertiary
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-4">
        <AppButton variant="outlined" size="l" color="primary">
          outlined + primary
        </AppButton>
        <AppButton variant="outlined" size="m" color="primary">
          outlined
        </AppButton>
        <AppButton variant="outlined" size="s" color="primary">
          outlined
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-4">
        <AppButton variant="outlined" size="l" color="secondary">
          outlined + secondary
        </AppButton>
        <AppButton variant="outlined" size="m" color="secondary">
          outlined
        </AppButton>
        <AppButton variant="outlined" size="s" color="secondary">
          outlined
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-4">
        <AppButton variant="outlined" size="l" color="tertiary">
          outlined + tertiary
        </AppButton>
        <AppButton variant="outlined" size="m" color="tertiary">
          outlined
        </AppButton>
        <AppButton variant="outlined" size="s" color="tertiary">
          outlined
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-5">
        <AppButton variant="contained" size="l" color="primary" disabled>
          Disable + primary + contained
        </AppButton>
        <AppButton variant="contained" size="m" color="secondary" disabled>
          Disable + secondary + contained
        </AppButton>
        <AppButton variant="contained" size="s" color="tertiary" disabled>
          Disable + tertiary + contained
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-5">
        <AppButton variant="outlined" size="l" color="primary" disabled>
          Disable + primary + outlined
        </AppButton>
        <AppButton variant="outlined" size="m" color="secondary" disabled>
          Disable + secondary + outlined
        </AppButton>
        <AppButton variant="outlined" size="s" color="tertiary" disabled>
          Disable + tertiary + outlined
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end justify-start pl-5 py-5 mt-5 bg-blue-400 h-[100px]">
        <AppButton variant="plain" size="l" color="primary">
          Text + size l
        </AppButton>
        <AppButton variant="plain" size="m" color="secondary">
          Text + size m
        </AppButton>
        <AppButton variant="plain" size="s" color="tertiary">
          Text + size s
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end justify-start pl-5 py-5 mt-5 bg-blue-400 h-[100px]">
        <AppButton variant="plain" size="l" color="primary" disabled>
          Disable + primary + plain
        </AppButton>
        <AppButton variant="plain" size="m" color="secondary" disabled>
          Disable + primary + plain
        </AppButton>
        <AppButton variant="plain" size="s" color="tertiary" disabled>
          Disable + primary + plain
        </AppButton>
      </div>
      <div className="flex flex-row gap-2 items-end mt-5">
        <AppButton variant="contained" size="l">
          contained + size l
        </AppButton>
        <AppButton variant="contained" size="m">
          contained + size m
        </AppButton>
        <AppButton variant="contained" size="s">
          contained + size s
        </AppButton>
      </div>
      <h1 className="mt-7">Input:</h1>
      <div className="flex flex-row gap-5">
        <div className="flex flex-col gap-2">
          <AppInput
            label="Label"
            variant="contained"
            placeholder="Placeholder"
            className="max-w-[300px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <AppInput
            label="Label"
            variant="contained"
            placeholder="Placeholder text"
            className="max-w-[300px]"
            value="disabled"
            disabled
          />
          <AppInput
            label="Label"
            variant="contained"
            placeholder="Placeholder text"
            className="max-w-[300px]"
            value="This is filled data"
            error="This is error message"
          />
          <AppInputPassword
            label="Password"
            variant="contained"
            placeholder="Placeholder text"
            className="max-w-[300px]"
          />
          <AppInput
            label="Label"
            variant="contained"
            placeholder="Placeholder"
            className="max-w-[300px]"
            required
            renderSuffixInput={<span>Suffix</span>}
          />

          <AppInputTextArea
            label={"label_request"}
            required
            className="lg:col-span-2"
            classNameLabel="tracking-widest"
            height="h-[232px] lg:h-[172px]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <AppInput
            label="Label"
            variant="outlined"
            placeholder="Placeholder"
            className="max-w-[300px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <AppInput
            label="Label"
            variant="outlined"
            placeholder="Placeholder text"
            className="max-w-[300px]"
            value="disabled"
            disabled
          />
          <AppInput
            label="Label"
            variant="contained"
            placeholder="Placeholder text"
            className="max-w-[300px]"
            value="disabled + error"
            disabled
            error="Error"
          />
          <AppInput
            label="Label"
            variant="outlined"
            placeholder="Placeholder text"
            className="max-w-[300px]"
            value="This is filled data"
            error="This is error message"
          />
          <AppInputPassword
            label="Password"
            variant="outlined"
            placeholder="Placeholder text"
            className="max-w-[300px]"
          />
          <AppInput
            label="Label"
            variant="outlined"
            placeholder="Placeholder"
            className="max-w-[300px]"
            required
            renderSuffixInput={<span>Suffix</span>}
          />

          <AppInputTextArea
            label={"label_request"}
            required
            className="lg:col-span-2"
            classNameLabel="tracking-widest"
            height="h-[232px] lg:h-[172px]"
            placeholder="Value..."
          />
          <AppInputTextArea
            label={"label_request"}
            required
            className="lg:col-span-2"
            classNameLabel="tracking-widest"
            height="h-[232px] lg:h-[172px]"
            placeholder="PlaceHolder + hint"
            hintMessage="Hint message"
          />
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <AppSelect
          label={"Label"}
          placeholder="Select"
          value={selected2}
          options={[
            { value: "1", label: "1" },
            { value: "2", label: "2" },
          ]}
          onChange={(e) => setSelected2(e)}
          required
        />
        <AppMultiSelect
          label="Label"
          value={selected}
          onChange={(value) => {
            setSelected(value);
          }}
          options={[
            { group: "Spa" },
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { group: "Hair" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
          ]}
          required
        />
        <AppSelectBox1
          options={[
            { value: "1", label: "1" },
            { value: "2", label: "2" },
          ]}
        ></AppSelectBox1>
        <AppSelectBox
          options={[
            { value: "1", label: "1" },
            { value: "2", label: "2" },
          ]}
          value={"2"}
          defaultValue={"2"}
        ></AppSelectBox>
      </div>
      <h1 className="mt-7">Toggle switch:</h1>
      <LanguageSwitch />
      <AppToggleSwitch
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      {checked ? <span>Checked</span> : <span>Not Checked</span>}
      <h1 className="mt-7">Drawer Menu:</h1>
      <DrawerMenu />
      {/* <DrawerNav /> */}
      <h1 className="mt-7">Pagination:</h1>
      <AppPagination count={50} defaultPage={1} />
      <AppCountdown seconds={100} onFinish={() => toastSuccess("Finish")} />
      <h1 className="mt-7">Toast:</h1>
      <div className="flex flex-col">
        <h2
          className="text-success cursor-pointer"
          onClick={() => toastSuccess("Created deposit request successfully!")}
        >
          Toast success
        </h2>
        <h2
          className="text-error cursor-pointer"
          onClick={() =>
            toastError(
              "Maximum number of bank accounts is 10. Please remove an account to add the new one"
            )
          }
        >
          Toast error
        </h2>
      </div>
      <h1 className="mt-7">Flag:</h1>
      <span className="fi fis fi-gr"></span>
      <h1 className="mt-7">Color:</h1>
      <div className="flex flex-row">
        <div className="w-1/6 h-12 bg-success" />
        <div className="w-1/6 h-12 bg-info" />
        <div className="w-1/6 h-12 bg-warning" />
        <div className="w-1/6 h-12 bg-error" />
        <div className="w-1/6 h-12 bg-error1" />
      </div>
    </div>
  );
};

export default UiKit;
