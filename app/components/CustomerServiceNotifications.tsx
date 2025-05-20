import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import resourceApi from "../services/query/endpoints/resource";
import Table, { IColumn } from "./bases/Table";
import { customerServiceAction } from "../features/profile/customerServiceSlice";
import { TNotificationsItem } from "../classes/Resource";
import moment from "moment";
import BackNotiIcon from "./icons/BackNotiIcon";

const CustomerServiceNotifications = () => {
  const {
    notification: {
      notificationsList,
      filters,
      myActivitiesFilter,
      notificationDetail,
      idItemDetail,
    },
  } = useAppSelector((state) => state.customerService);
  const [getNotificationList] = resourceApi.useLazyGetNotificationsListQuery();
  const [getDetailNoti] = resourceApi.useLazyGetDetailIdNotiQuery();
  const dispatch = useAppDispatch();

  const handleChangePage = useCallback(
    (page: number) => {
      dispatch(
        customerServiceAction.handleProfileChangeFilter({
          ...filters,
          page,
        }),
      );
    },
    [dispatch, filters],
  );

  const handleChangeItemPerPage = useCallback(
    (size: number, page: number) => {
      dispatch(
        customerServiceAction.handleProfileChangeFilter({
          ...filters,
          page,
          take: size,
        }),
      );
    },
    [filters, dispatch],
  );
  const columns: IColumn<TNotificationsItem>[] = [
    {
      title: "Title" || "",
      render: (_, item) => `${item?.title}`,
      width: "60%",
    },
    {
      title: "Publication date" || "",
      render: (_, item) =>
        item?.publishDate ? `${moment(item?.publishDate).format("MMM DD, YYYY")}` : "-",
      width: "20%",
    },
  ];

  const handleClickRow = useCallback(
    (item: TNotificationsItem) => {
      dispatch(customerServiceAction.setIdItemDetail(item.id));
    },
    [dispatch],
  );

  useEffect(() => {
    getNotificationList({
      limit: filters.take,
      page: filters.page,
      fromTime: myActivitiesFilter.from.toString(),
      toTime: myActivitiesFilter.to.toString(),
    });
  }, [
    filters.page,
    filters.take,
    getNotificationList,
    myActivitiesFilter.from,
    myActivitiesFilter.to,
  ]);

  useEffect(() => {
    if (!idItemDetail) return;
    getDetailNoti(idItemDetail);
  }, [getDetailNoti, idItemDetail]);

  return (
    <div
      className="lg:px-[30px] px-[20px] pt-[25px] lg:pb-[44px] pb-[25px] dark:bg-[#232323] 
                        bg-[#FFFFFF] rounded-[10px] "
    >
      {!idItemDetail && (
        <>
          <p
            className="font-semibold dark:text-white text-[20px] 
                            border-b leading-[30px] pb-[10px] 
                            dark:border-b-[#393939] border-b-[#E6E6E6] mb-6"
          >
            Notifications
          </p>
          {/* <CustomerSeviceNotiFilters /> */}

          <div className="w-full lg:overflow-visible overflow-auto relative">
            <Table
              columns={columns}
              data={notificationsList}
              displayIndexNumber
              handleChangePage={handleChangePage}
              filter={{
                ...filters,
                size: filters.take,
                total: filters.total,
              }}
              onClickRow={handleClickRow}
              handleChangeItemPerPage={handleChangeItemPerPage}
            />
          </div>
        </>
      )}
      {idItemDetail && (
        <>
          <div
            className="border-b dark:border-b-[#393939] 
                                border-b-[#E6E6E6] flex items-center justify-between pb-[10px]"
          >
            <div
              className="font-semibold dark:text-white text-[20px] 
                             leading-[30px]"
            >
              Notifications
            </div>
            <div
              className="py-[13.5px] px-[15.5px] border rounded-[8px] 
                            border-[#000000]/[10%] cursor-pointer dark:border-[#4E5156]"
              onClick={() => {
                dispatch(customerServiceAction.resetNotificationDetail(null));
                dispatch(customerServiceAction.setIdItemDetail(null));
              }}
            >
              <BackNotiIcon className="w-[14px] h-[14px] fill-dark dark:fill-white" />
            </div>
          </div>

          <div className="text-[#000000] dark:text-[#ffffff] font-bold text-[32px] pt-[14px] pb-[20px]">
            {notificationDetail.title}
          </div>
          <div className="text-[#000000]/[50%]  dark:text-[#ffffff]/[40%] font-normal text-[14px] pb-[32px]">
            {notificationDetail.createdAt &&
              moment(notificationDetail.createdAt).format("MMM DD, YYYY")}
          </div>
          <div
            className="text-[#000000] font-normal text-[14px] dark:text-[#ffffff] ck-content"
            dangerouslySetInnerHTML={{ __html: notificationDetail.description }}
          />
        </>
      )}
    </div>
  );
};

export default CustomerServiceNotifications;
