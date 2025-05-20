import api from "../api";
import {
  EWebtoonResponseComicsNoPaginate,
  EWebtoonResponseDailyComic,
  TWebtoonComicQuery,
  TDailyComicQuery,
  TEpisodesQuery,
  TMyLibraryComicQuery,
  EWebtoonResponseComics,
  EWebtoonResponseComicsByGenres,
} from "../../../classes/Comic";

const comicApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getComics: builder.query<EWebtoonResponseComics, TWebtoonComicQuery>({
      query: (args) => ({
        url: "/webtoon-comics",
        params: args,
      }),
    }),
    getDailyComics: builder.query<EWebtoonResponseDailyComic, TDailyComicQuery>({
      query: (params) => ({
        url: "/webtoon-comics/daily",
        params,
      }),
    }),
    getBannerMenuComics: builder.query<EWebtoonResponseComicsNoPaginate, unknown>({
      query: () => ({
        url: "/webtoon-comics/banner-menu",
      }),
    }),
    getRecentlyReadComics: builder.query<EWebtoonResponseComicsNoPaginate, unknown>({
      query: () => ({
        url: "/webtoon-comics/recently-read",
      }),
    }),
    getTodayPickComics: builder.query<EWebtoonResponseComicsNoPaginate, unknown>({
      query: () => ({
        url: "/webtoon-comics/today-pick",
      }),
    }),
    getPopularComics: builder.query<EWebtoonResponseComics, TDailyComicQuery>({
      query: (args) => ({
        url: "/webtoon-comics/popular",
        params: args,
      }),
    }),
    getPartneredToomicsComics: builder.query<EWebtoonResponseComics, TDailyComicQuery>({
      query: (args) => ({
        url: "/webtoon-comics/partnered-toomics",
        params: args,
      }),
    }),
    getComicsByGenres: builder.query<EWebtoonResponseComicsByGenres, unknown>({
      query: () => ({
        url: "/webtoon-comics/by-genres",
      }),
    }),
    getRecommendationComics: builder.query<EWebtoonResponseComics, TDailyComicQuery>({
      query: (args) => ({
        url: "/webtoon-comics/recommendations",
        params: args,
      }),
    }),
    getMyLibraryComics: builder.query<unknown, TMyLibraryComicQuery>({
      query: (args) => ({
        url: "/webtoon-comics/my-library",
        params: args,
      }),
    }),
    getComic: builder.query<unknown, { id: number }>({
      query: ({ id }) => ({
        url: `/webtoon-comics/${id}`,
      }),
    }),
    getEpisodes: builder.query<unknown, TEpisodesQuery>({
      query: (args) => ({
        url: "/webtoon-episodes",
        params: args,
      }),
    }),
    getEpisode: builder.query<unknown, { id: number }>({
      query: ({ id }) => ({
        url: `/webtoon-episodes/${id}`,
      }),
    }),
    buyEpisode: builder.mutation<unknown, { id: number }>({
      query: ({ id }) => ({
        url: `/webtoon-episodes/buy-episode/${id}`,
        method: "POST",
      }),
    }),
  }),
});

export default comicApi;
