import DailySection from "@/components/pages/daily/DailySection";
import { Metadata } from "next";
import { DAYList } from "@/constants/const";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ dayFilter?: string }>;
}): Promise<Metadata> {
  const { dayFilter } = await searchParams;

  // Find the day label from the filter value
  const selectedDay = DAYList.find((day) => day.value === dayFilter);
  const dayLabel = selectedDay ? `  ${selectedDay.label}` : "";

  return {
    title: dayFilter ? `SmileToon - Daily > ${dayLabel}` : "SmileToon - Daily",
  };
}

const Page = () => {
  return <DailySection />;
};

export default Page;
