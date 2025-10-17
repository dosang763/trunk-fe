import { ITab } from "@/components/base/AppTab";
import { IFilterOption } from "@/components/common/modals/FilterOptionByModal";
import { SORT_BY } from "@/constants/enum";

export const sortByList: IFilterOption[] = [
  {
    id: 1,
    label: "Recently Read",
    value: SORT_BY.LATEST,
    name: "sort-by",
  },
  {
    id: 2,
    label: "Recently Updated",
    value: SORT_BY.UPDATED,
    name: "sort-by",
  },
  {
    id: 3,
    label: "Title (A to Z)",
    value: SORT_BY.TITLE_AZ,
    name: "sort-by",
  },
  {
    id: 4,
    label: "Title (Z to A)",
    value: SORT_BY.TITLE_ZA,
    name: "sort-by",
  },
];

export const tabList: ITab[] = [
  {
    label: "Recently Reads",
    value: "current-reads",
  },
];
