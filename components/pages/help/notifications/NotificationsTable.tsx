import AppPagination from "@/components/common/AppPagination";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import useNotifications from "@/stores/notifications/useNotifications";
import { getTimeAgo } from "@/utils/utils";
import classNames from "classnames";
import { useTranslations } from "next-intl";

const NotificationsTable = ({
  setIsViewDetail,
}: {
  setIsViewDetail: React.Dispatch<React.SetStateAction<number | undefined>>;
}) => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(768);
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
            className={classNames(
              "flex  rounded-lg border border-secondary/18 bg-white p-5 dark:bg-primary2 dark:text-white dark:border-neutral-gray8/16",
              {
                "flex-col gap-2 p-0": isMobile,
                "flex-row items-center justify-between gap-[30px]": !isMobile,
              }
            )}
            onClick={() => setIsViewDetail(i.id)}
          >
            <div className="flex-1 font-medium text-base">{i.title}</div>
            <div className="text-tiny leading-[130%] text-secondary/60 font-medium dark:text-neutral-gray8/60">
              {getTimeAgo(i.updatedAt)}, {t("notifications.updated-at")}
            </div>
          </div>
        ))}
      </div>
      {!!notificationSystemMeta?.totalPages &&
        notificationSystemMeta?.totalPages > 5 && (
          <AppPagination
            count={notificationSystemMeta?.totalPages}
            defaultPage={notificationSystemFilter.page}
            onPageChange={(page) => updateFilters({ page })}
            className="justify-center"
          />
        )}
    </>
  );
};

export default NotificationsTable;
