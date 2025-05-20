import { EEventPartnerSite } from "./Event";
import { TDirection } from "./Marketplace";
import { EToken_Type } from "./User";

export type EWebtoonComic = {
  id: number;
  landingSite: EEventPartnerSite;
  link: string;
  authorName: string;
  title: string;
  description: string;
  webtoonGenresId: number;
  webtoonAuthorsId: number;
  classification: TWebtoonComicsClassification[];
  day: TWebtoonComicsDay[];
  expectedReleaseDate: string;
  paymentType: EToken_Type;
  paymentFormat: TWebtoonComicsPaymentFormat;
  rs: string;
  mg: string;
  status: boolean;
  imagePc: string;
  imageMobile: string;
  imagePcThumbnail: string;
  imageMobileThumbnail: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  webtoonAuthor: EWebtoonAuthor;
  webtoonGenre: EWebtoonGenre;
  countEpisodes: number;
  countReadEpisodes?: number;
  firstEpisode?: EWebtoonEpisode;
  recentlyReadEpisodeId?: number;
  continueReadingEpisode?: EWebtoonEpisode;
  isUp: boolean;
};

export type EWebtoonEpisode = {
  id: number;
  title: string;
  webtoonComicsId: number;
  episodeNumber: string;
  episodeString: string;
  expectedReleaseDate: string;
  paymentType: EWebtoonEpisodePaymentType;
  isBuyed: boolean;
  isUp: boolean;
  isRead: boolean;
  isEarned: boolean;
  previousEpisode?: EWebtoonEpisode;
  nextEpisode?: EWebtoonEpisode;
  status: boolean;
  amount: string;
  avatar: string;
  isDarkMode: boolean;
  images: string[];
  imagesThumbnail: string[];
  views: string;
  createdAt: string;
  updatedAt: string;
  webtoonComic: EWebtoonComic;
};

export type EWebtoonAuthor = {
  id: number;
  name: string;
  userId: number;
  address: string;
  memo: string;
  pendingGT: string;
  pendingRT: string;
  earningsGT: string;
  earningsRT: string;
  earnedGT: string;
  earnedRT: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type EWebtoonGenre = {
  id: number;
  title: string;
  priority: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type TWebtoonComicQuery = {
  page: number;
  limit: number;
  classification: string;
  search?: string;
};

export enum ESortByMyLibraryComics {
  RECENTLY_READ = "recently_read",
  RECENTLY_UPDATED = "recently_updated",
}

export type TMyLibraryComicQuery = {
  page: number;
  limit: number;
  search?: string;
  sortBy: ESortByMyLibraryComics;
};

export type TDailyComicQuery = {
  page: number;
  limit: number;
  search?: string;
};

export type TSearchComicQuery = {
  search?: string;
};

export interface EWebtoonResponseDailyComic {
  type: string;
  message: string;
  success: boolean;
  data: [EWebtoonComic[], number, TWebtoonComicsDay][];
  page: number;
  limit: number;
}

export interface EWebtoonResponseComics {
  type: string;
  message: string;
  success: boolean;
  data: EWebtoonComic[];
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface EWebtoonComicListByGenre {
  id: number;
  webtoonGenre: EWebtoonGenre;
  arrangeWebtoonComics: EWebtoonComic[];
}

export interface EWebtoonResponseComicsByGenres {
  type: string;
  message: string;
  success: boolean;
  data: EWebtoonComicListByGenre[];
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface EWebtoonResponseComicsNoPaginate {
  type: string;
  message: string;
  success: boolean;
  data: EWebtoonComic[];
}

export type TEpisodesQuery = {
  page: number;
  limit: number;
  webtoonComicsId: number;
  direction: TDirection;
};

export enum TWebtoonComicsClassification {
  DAILY = "daily",
  NEW = "new",
  POPULAR = "popular",
  COMPLETED = "completed",
}

export enum TWebtoonComicsDay {
  MON = "mon",
  TUE = "tue",
  WED = "wed",
  THU = "thu",
  FRI = "fri",
  SAT = "sat",
  SUN = "sun",
}

export enum TWebtoonComicsPaymentFormat {
  NONE = "none",
  RS = "rs",
  MG = "mg",
  RS_MG = "rs_mg",
}

export enum TWebtoonComicsTabOptions {
  HOME = "home",
  POPULAR = "popular",
  MY_LIBRARY = "my_library",
}

export enum EWebtoonEpisodePaymentType {
  FREE = "free",
  RT = "0",
  GT = "1",
}
