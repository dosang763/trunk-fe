"use client";

import BestCompletedSeries from "./best-completed-series/BestCompletedSeries";
import DailyCalendar from "./daily-calendar/DailyCalendar";
import NewRelease from "./new-release/NewRelease";
import NotifiedBanner from "./NotifiedBanner";
import RealTimeRankings from "./real-time-rankings/RealTimeRankings";
import RecentlyRead from "./recently-read/RecentlyRead";
// import SaleNow from "./sale-now/SaleNow";
// import MoreSeries from "./more-series/MoreSeries";
import Banner from "./Banner/Banner";
import GenreHomeList from "./genre-list/GenreHomeList";
import { useSearchParams } from "next/navigation";

const Home = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  console.log("token", token);
  return (
    <div className="bg-white dark:bg-primary2">
      <Banner />
      <RecentlyRead />
      <RealTimeRankings />
      <DailyCalendar />
      <NewRelease />
      <BestCompletedSeries />
      <NotifiedBanner />

      <GenreHomeList />
      {/* <SaleNow />
      <MoreSeries /> */}
    </div>
  );
};

export default Home;
