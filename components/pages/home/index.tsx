"use client";

import BestCompletedSeries from "./best-completed-series/BestCompletedSeries";
import DailyCalendar from "./daily-calendar/DailyCalendar";
import NewRelease from "./new-release/NewRelease";
import RecentlyRead from "./recently-read/RecentlyRead";
import Banner from "./Banner/Banner";
import GenreHomeList from "./genre-list/GenreHomeList";
import MoreSeries from "./more-series/MoreSeries";

const Home = () => {
  return (
    <div className="bg-white dark:bg-primary2">
      <Banner />
      <RecentlyRead />
      {/* <RealTimeRankings /> */}
      {/* <DailyCalendar /> */}
      {/* <NewRelease /> */}
      {/* <BestCompletedSeries /> */}
      {/* <NotifiedBanner /> */}

      <GenreHomeList />
      {/* <MoreSeries /> */}
      {/* <SaleNow /> */}
    </div>
  );
};

export default Home;
