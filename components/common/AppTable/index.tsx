"use client";

import EmptyIcon from "@/public/icons/Empty.svg";

import React, { memo, forwardRef } from "react";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import AppPagination from "../AppPagination";
import classNames from "classnames";

export interface IColumn<T> {
  key: keyof T;
  title: string | React.ReactNode;
  headerProps?: React.ThHTMLAttributes<HTMLTableCellElement>;
  rowProps?: React.TdHTMLAttributes<HTMLTableCellElement>;
  render?: (value: T[keyof T], rowData: T, index: number) => React.ReactNode;
}
export interface AppTableProps<T> {
  data: T[] | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: Array<IColumn<any>>;
  loadMore?: () => void;
  onRowClick?: (item: T, index: number) => void;
  rowEndDecorator?: (((data: T[], index: number) => React.ReactNode) | null)[];
  rowFooter?: React.ReactNode;

  itemsPerPage?: number;
  currentPage?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  className?: {
    root?: React.HTMLAttributes<T>["className"];
    table?: React.HTMLAttributes<T>["className"];
    rowFooter?: React.HTMLAttributes<T>["className"];
  };
  noData?: string | React.ReactNode;
  minHeightTable?: string;
  renderPagination?: React.ReactNode;
  hasOverflow?: boolean;
}

const AppTable = memo(
  forwardRef(
    <T,>(
      {
        columns,
        data,
        loadMore,
        onRowClick,
        rowEndDecorator,
        rowFooter,
        itemsPerPage = 10,
        totalItems = 0,
        onPageChange,
        currentPage: _currentPage,
        className,
        noData,
        minHeightTable = "min-h-[480px]",
        renderPagination,
        hasOverflow = true,
        ...props
      }: AppTableProps<T>,
      ref: React.Ref<HTMLTableElement>
    ) => {
      const { setEl } = useIntersectionObserver({ loadMore });
      const totalPages = totalItems ? Math.ceil(totalItems / itemsPerPage) : 1;

      const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
          const newPage = Math.min(page, totalPages);
          onPageChange?.(newPage);
        }
      };

      // useEffect(() => {
      //   // if (_currentPage > totalPages) {
      //   onPageChange?.(totalPages);
      //   // }
      // }, [totalPages, loadMore, totalItems, onPageChange, _currentPage]);

      return (
        <div className={className?.root}>
          <div
            className={classNames(
              `${hasOverflow ? "overflow-x-auto!" : ""} ${
                data?.length === 0
                  ? "border-[0px] lg:border-[1px]"
                  : "border-[1px]"
              }`,
              "rounded-lg overflow-hidden",
              {
                "border-secondary/18": data && data?.length > 0,
              }
            )}
          >
            <table
              ref={ref}
              {...props}
              className={classNames(
                `min-w-full overflow-visible ${
                  data === null || data.length === 0 ? minHeightTable : ""
                } ${className?.table}`
              )}
            >
              <thead
                className={classNames(
                  "bg-tertiary/8 border-b border-secondary/18",
                  {
                    "hidden lg:table-header-group": data?.length === 0,
                  }
                )}
              >
                <tr className="bg-background">
                  {columns.map((column, index) => (
                    <th
                      key={index}
                      {...column.headerProps}
                      className={classNames(
                        "py-3 px-4 text-left text-secondary/60 text-sm leading-5 font-normal",
                        column.headerProps?.className
                      )}
                    >
                      {column.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={classNames("overflow-visible")}>
                {data === null ? (
                  <tr>
                    <td colSpan={columns.length} className="h-48"></td>
                  </tr>
                ) : data.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="text-center">
                      <div className="flex flex-col py-16 items-center justify-center gap-2 w-full h-full">
                        {noData ? (
                          noData
                        ) : (
                          <>
                            <EmptyIcon />
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  data?.map((item, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className={`border-b border-secondary/18 text-neutral last:border-b-0 ${
                        onRowClick && "cursor-pointer"
                      }`}
                      onClick={() => onRowClick?.(item, rowIndex)}
                    >
                      {columns.map((column, colIndex) => (
                        <td
                          key={colIndex}
                          {...column.rowProps}
                          className={`py-3 px-4 ${column.rowProps?.className}`}
                          ref={(el) => {
                            if (rowIndex !== data.length - 1) return;

                            setEl(el);
                          }}
                        >
                          {column.render ? (
                            column.render(
                              item[column.key as keyof T],
                              item,
                              rowIndex
                            )
                          ) : (
                            <>{item[column.key as keyof T]}</>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
                {rowEndDecorator?.some(Boolean) && data && data.length > 0 && (
                  <tr>
                    {columns.map((_column, colIndex) => (
                      <td key={colIndex} className="py-3 px-4">
                        {rowEndDecorator[colIndex]?.(data, colIndex)}
                      </td>
                    ))}
                  </tr>
                )}
                {rowFooter && (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className={`py-3 px-4 ${className?.rowFooter}`}
                    >
                      {rowFooter}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {renderPagination ||
            (data !== null && data?.length > 0 && totalPages > 1 && (
              <AppPagination
                defaultPage={_currentPage}
                count={totalPages}
                onPageChange={handlePageChange}
                className="justify-end py-3"
              />
            ))}
        </div>
      );
    }
  )
);

export default AppTable;
