import { IFilterOption } from "@/components/common/modals/FilterOptionByModal";
import { EDAYS } from "./enum";
import { routing } from "@/i18n/routing";

export const KEY_STORAGE = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  SESSION: "session",
} as const;

export const DAYS = [
  EDAYS.date_sun,
  EDAYS.date_mon,
  EDAYS.date_tue,
  EDAYS.date_wed,
  EDAYS.date_thu,
  EDAYS.date_fri,
  EDAYS.date_sat,
];

export const DAYList: { value: EDAYS; label: string }[] = [
  { value: EDAYS.date_mon, label: "Mon" },
  { value: EDAYS.date_tue, label: "Tue" },
  { value: EDAYS.date_wed, label: "Wed" },
  { value: EDAYS.date_thu, label: "Thu" },
  { value: EDAYS.date_fri, label: "Fri" },
  { value: EDAYS.date_sat, label: "Sat" },
  { value: EDAYS.date_sun, label: "Sun" },
];

export const TIMER_SKELETON = 200;

export const defaultLocale = routing.defaultLocale;
export const languageList: (IFilterOption & {
  currency: string;
})[] = [
  {
    id: 1,
    label: "English",
    value: "en",
    name: "language",
    currency: "USD",
  },
  {
    id: 2,
    label: "Korean",
    value: "kr",
    name: "language",
    currency: "KRW",
  },
  {
    id: 3,
    label: "日本語",
    value: "日本語",
    name: "language",
    currency: "USD",
  },
];

export const ContentRecentlyWatched = [
  {
    id: 2,
    createdAt: "2025-07-01T07:18:48.894Z",
    updatedAt: "2025-07-01T07:18:48.894Z",
    deletedAt: null,
    type: "recently_read",
    status: "active",
    lastUpdateTime: "1751354328893",
    episode: {
      id: 4,
      createdAt: "2025-06-16T07:10:53.461Z",
      updatedAt: "2025-07-01T07:20:07.000Z",
      deletedAt: null,
      episodeNumber: 1,
      episodeString: "",
      title: "eeeee1111",
      expectedReleaseDate: "2025-07-01T10:12:00.000Z",
      thumbnail:
        "https://api.webtoon.sotatek.works/uploads/contents/1750057846509.png",
      nonUserViewing: false,
      viewCount: 2,
      paymentType: "paid",
      paymentUnit: "krw",
      paymentAmount: "3232.00",
      bgColor: "#000000",
    },
    content: {
      id: 1,
      createdAt: "2025-06-09T10:54:25.958Z",
      updatedAt: "2025-07-01T07:58:33.000Z",
      deletedAt: null,
      title: "1111111111",
      description: "123",
      imagePc:
        "https://api.webtoon.sotatek.works/uploads/contents/1751022855121.png",
      imageMobile:
        "https://api.webtoon.sotatek.works/uploads/contents/1749466421211.jpg",
      expectedReleaseDate: "2025-06-27T18:15",
      author: {
        id: 2,
        createdAt: "2025-06-09T06:54:31.278Z",
        updatedAt: "2025-06-09T06:54:31.278Z",
        deletedAt: null,
        name: "123",
        email: "weqq",
        bankNumber: "4324",
        memo: "32432",
      },
      genre: {
        id: 1,
        createdAt: "2025-06-09T05:37:55.523Z",
        updatedAt: "2025-06-09T05:37:55.523Z",
        deletedAt: null,
        name: "54545",
      },
      status: "active",
      viewCount: 817,
    },
  },
  {
    id: 3,
    createdAt: "2025-07-01T07:20:07.736Z",
    updatedAt: "2025-07-01T07:20:07.736Z",
    deletedAt: null,
    type: "recently_read",
    status: "active",
    lastUpdateTime: "1751354407735",
    episode: {
      id: 4,
      createdAt: "2025-06-16T07:10:53.461Z",
      updatedAt: "2025-07-01T07:20:07.000Z",
      deletedAt: null,
      episodeNumber: 1,
      episodeString: "",
      title: "eeeee1111",
      expectedReleaseDate: "2025-07-01T10:12:00.000Z",
      thumbnail:
        "https://api.webtoon.sotatek.works/uploads/contents/1750057846509.png",
      nonUserViewing: false,
      viewCount: 2,
      paymentType: "paid",
      paymentUnit: "krw",
      paymentAmount: "3232.00",
      bgColor: "#000000",
    },
    content: {
      id: 3,
      createdAt: "2025-06-12T08:18:56.439Z",
      updatedAt: "2025-07-01T08:00:36.000Z",
      deletedAt: null,
      title: "tttttyt",
      description: "yyrtytytryt",
      imagePc:
        "https://api.webtoon.sotatek.works/uploads/contents/1749716329595.png",
      imageMobile:
        "https://api.webtoon.sotatek.works/uploads/contents/1749716332805.jpg",
      expectedReleaseDate: "2025-06-28T15:21",
      author: {
        id: 2,
        createdAt: "2025-06-09T06:54:31.278Z",
        updatedAt: "2025-06-09T06:54:31.278Z",
        deletedAt: null,
        name: "123",
        email: "weqq",
        bankNumber: "4324",
        memo: "32432",
      },
      genre: {
        id: 1,
        createdAt: "2025-06-09T05:37:55.523Z",
        updatedAt: "2025-06-09T05:37:55.523Z",
        deletedAt: null,
        name: "54545",
      },
      status: "active",
      viewCount: 5,
    },
  },
  {
    id: 4,
    createdAt: "2025-07-01T08:00:15.106Z",
    updatedAt: "2025-07-01T08:00:23.000Z",
    deletedAt: null,
    type: "recently_read",
    status: "active",
    lastUpdateTime: "1751356823199",
    episode: {
      id: 6,
      createdAt: "2025-06-25T03:17:13.693Z",
      updatedAt: "2025-07-01T08:00:23.000Z",
      deletedAt: null,
      episodeNumber: 3,
      episodeString: null,
      title: "episode title 2",
      expectedReleaseDate: "2025-06-25T03:17:00.000Z",
      thumbnail:
        "https://api.webtoon.sotatek.works/uploads/contents/1750821343516.png",
      nonUserViewing: false,
      viewCount: 1,
      paymentType: "free",
      paymentUnit: "krw",
      paymentAmount: null,
      bgColor: "#000000",
    },
    content: {
      id: 6,
      createdAt: "2025-06-25T03:13:58.062Z",
      updatedAt: "2025-07-01T08:00:25.000Z",
      deletedAt: null,
      title: "Thai-test-comic",
      description: "Description",
      imagePc:
        "https://api.webtoon.sotatek.works/uploads/contents/1750821228192.png",
      imageMobile:
        "https://api.webtoon.sotatek.works/uploads/contents/1750821235377.jpg",
      expectedReleaseDate: "2025-06-25T10:15",
      author: {
        id: 1,
        createdAt: "2025-06-09T06:51:20.775Z",
        updatedAt: "2025-06-11T11:57:31.000Z",
        deletedAt: null,
        name: "name1",
        email: "email1",
        bankNumber: "bankNumber",
        memo: "memo",
      },
      genre: {
        id: 3,
        createdAt: "2025-06-09T05:42:26.421Z",
        updatedAt: "2025-06-09T05:42:26.421Z",
        deletedAt: null,
        name: "tretret",
      },
      status: "active",
      viewCount: 74,
    },
  },
];
