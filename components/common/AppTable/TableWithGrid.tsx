import { Fragment } from "react";
import { StripedGridItem } from "./StripedGridItem";

export type ColumnType = {
  label: React.ReactNode;
  element: React.ReactNode;
  required?: boolean;
  hidden?: boolean;
  className?: string;
  classNameElement?: string;
};

type Props = {
  title?: string;
  columns: ColumnType[];
  className?: string;
};

export const TableWithGrid = ({ columns, title, className }: Props) => {
  return (
    <div className={`w-full flex flex-col ${className}`}>
      {title && (
        <div className="text-lg text-secondary tracking-[1.6px] font-extrabold uppercase mb-2">
          {title}
        </div>
      )}
      <div className="border border-neutral-gray5 overflow-hidden mb-2.5">
        {columns.map((col, index: number) => (
          <Fragment key={`info_table_col_${index}`}>
            {col.hidden ? null : (
              <div className="border-b border-neutral-gray5 last:border-b-0">
                <StripedGridItem
                  title={col.label}
                  classNameElement={col.classNameElement}
                >
                  {col.element}
                </StripedGridItem>
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
};
