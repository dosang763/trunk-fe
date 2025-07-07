"use client";

import AppTable, { IColumn } from "@/components/common/AppTable";

const PaymentHistoryTable = () => {
  const columns: Array<IColumn<{ username: string; email: string }>> = [
    {
      title: "User Name",
      key: "username",
      rowProps: {
        className: "min-w-[249px] max-w-[249px] truncate",
      },
    },
    {
      title: "User Email",
      key: "email",
      rowProps: {
        className: "min-w-[249px] max-w-[249px] truncate",
      },
    },
  ];

  return (
    <AppTable
      columns={columns}
      data={[
        {
          username: "username",
          email: "email",
        },
        {
          username: "username",
          email: "email",
        },
      ]}
      currentPage={1}
      onPageChange={() => {}}
      itemsPerPage={10}
      totalItems={10}
    />
  );
};

export default PaymentHistoryTable;
