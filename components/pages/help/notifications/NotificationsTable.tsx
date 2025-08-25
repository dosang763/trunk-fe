import AppPagination from "@/components/common/AppPagination";
import useNotifications from "@/stores/notifications/useNotifications";
import { getTimeAgo } from "@/utils/utils";
import { useTranslations } from "next-intl";

const NotificationsTable = ({
  setIsViewDetail,
}: {
  setIsViewDetail: React.Dispatch<React.SetStateAction<number | undefined>>;
}) => {
  const t = useTranslations("common");
  const {
    notificationSystemList,
    notificationSystemFilter,
    notificationSystemMeta,
    updateFilters,
  } = useNotifications();
  return (
    <>
      <div className="flex flex-col gap-2">
        {notificationSystemList.map((i) => (
          <div
            key={i.id}
            className="flex flex-row items-center justify-between gap-[30px] rounded-lg border border-secondary/18 bg-white p-5"
            onClick={() => setIsViewDetail(i.id)}
          >
            <div className="flex-1 font-medium text-base">{i.title}</div>
            <div className="text-tiny leading-[130%] text-secondary/60 font-medium">
              {getTimeAgo(i.updatedAt)}, {t("notifications.updated-at")}
            </div>
          </div>
        ))}
      </div>
      <AppPagination
        count={notificationSystemMeta?.totalPages}
        defaultPage={notificationSystemFilter.page}
        onPageChange={(page) => updateFilters({ page })}
        className="justify-center"
      />
    </>
  );
};

export default NotificationsTable;
