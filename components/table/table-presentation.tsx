"use client";

import { TableData } from "@/types/table";
import { cn } from "@/lib/utils";
import { formatCellValue } from "@/lib/number-formatter";

interface TablePresentationProps {
  data: TableData;
}

export function TablePresentation({ data }: TablePresentationProps) {
  const style = data.style || "clean";

  return (
    <div className="relative">
      <div className="overflow-x-auto">
        <table className="border-collapse" style={{ tableLayout: 'fixed' }}>
          <colgroup>
            {data.columns.map((col) => (
              <col key={col.id} style={{ width: '200px' }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {data.columns.map((col, colIndex) => {
                const align = col.format?.align || (
                  col.dataType === "number" || col.dataType === "currency" || col.dataType === "percentage"
                    ? "right"
                    : "left"
                );
                return (
                  <th
                    key={col.id}
                    className={cn(
                      "font-medium text-gray-900 border-b-2 border-gray-900 text-xs",
                      style === "compact" ? "px-2 py-1" : "px-3 py-1.5",
                      align === "left" && "text-left",
                      align === "center" && "text-center",
                      align === "right" && "text-right"
                    )}
                  >
                    <div className="truncate">
                      {data.rows[0]?.[colIndex]?.value || `Column ${colIndex + 1}`}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {data.rows.slice(1).map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  style === "striped" && rowIndex % 2 === 0 && "bg-gray-50",
                  style === "striped" && rowIndex % 2 !== 0 && "bg-white",
                  style !== "striped" && "bg-white"
                )}
              >
                {row.map((cell, colIndex) => {
                  const column = data.columns[colIndex];
                  const align = column.format?.align || (
                    column.dataType === "number" || column.dataType === "currency" || column.dataType === "percentage"
                      ? "right"
                      : "left"
                  );
                  const formattedValue = formatCellValue(cell.value, column.dataType, column.format);

                  return (
                    <td
                      key={colIndex}
                      className={cn(
                        "text-gray-700 text-xs",
                        style === "compact" ? "px-2 py-0.5" : "px-3 py-1.5",
                        style === "bordered" && "border border-gray-300",
                        (style === "clean" || style === "striped" || style === "compact") && "border-b border-gray-200",
                        align === "left" && "text-left",
                        align === "center" && "text-center",
                        align === "right" && "text-right"
                      )}
                    >
                      <div className="truncate">
                        {formattedValue}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
