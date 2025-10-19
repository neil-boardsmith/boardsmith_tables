"use client";

import { useState, useRef, useEffect } from "react";
import { TableData, DataType } from "@/types/table";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { ColumnHeader } from "./column-header";
import { formatCellValue } from "@/lib/number-formatter";

interface TableEditorProps {
  data: TableData;
  onCellEdit: (rowIndex: number, colIndex: number, value: string) => void;
  onDeleteRow: (rowIndex: number) => void;
  onDeleteColumn: (colIndex: number) => void;
  onColumnTypeChange: (colIndex: number, type: DataType) => void;
  onColumnLabelChange: (colIndex: number, label: string) => void;
  onColumnFormatChange: (colIndex: number, format: any) => void;
  onBulkColumnFormatChange: (colIndices: number[], format: any) => void;
  onBulkColumnTypeChange: (colIndices: number[], type: DataType) => void;
}

export function TableEditor({
  data,
  onCellEdit,
  onDeleteRow,
  onDeleteColumn,
  onColumnTypeChange,
  onColumnLabelChange,
  onColumnFormatChange,
  onBulkColumnFormatChange,
  onBulkColumnTypeChange,
}: TableEditorProps) {
  const style = data.style || "clean";
  const [editingCell, setEditingCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [editValue, setEditValue] = useState("");
  const [selectedColumns, setSelectedColumns] = useState<Set<number>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingCell]);

  const handleCellClick = (rowIndex: number, colIndex: number) => {
    setEditingCell({ row: rowIndex, col: colIndex });
    setEditValue(data.rows[rowIndex][colIndex].value);
  };

  const handleCellBlur = () => {
    if (editingCell) {
      onCellEdit(editingCell.row, editingCell.col, editValue);
      setEditingCell(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!editingCell) return;

    if (e.key === "Enter") {
      e.preventDefault();
      handleCellBlur();
      // Move to next row
      if (editingCell.row < data.rows.length - 1) {
        handleCellClick(editingCell.row + 1, editingCell.col);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      handleCellBlur();
      // Move to next column (or next row if at end)
      if (editingCell.col < data.columns.length - 1) {
        handleCellClick(editingCell.row, editingCell.col + 1);
      } else if (editingCell.row < data.rows.length - 1) {
        handleCellClick(editingCell.row + 1, 0);
      }
    } else if (e.key === "Escape") {
      setEditingCell(null);
    }
  };

  const [lastSelectedColumn, setLastSelectedColumn] = useState<number | null>(null);

  const handleColumnSelectionToggle = (e: React.MouseEvent, colIndex: number) => {
    setSelectedColumns((prev) => {
      const newSet = new Set(prev);

      if (e.shiftKey && lastSelectedColumn !== null) {
        // Shift-click: Select range from last selected to current
        const start = Math.min(lastSelectedColumn, colIndex);
        const end = Math.max(lastSelectedColumn, colIndex);
        for (let i = start; i <= end; i++) {
          newSet.add(i);
        }
      } else if (e.metaKey || e.ctrlKey) {
        // Cmd/Ctrl-click: Toggle individual column
        if (newSet.has(colIndex)) {
          newSet.delete(colIndex);
        } else {
          newSet.add(colIndex);
        }
      } else {
        // Normal click: Select only this column
        newSet.clear();
        newSet.add(colIndex);
      }

      setLastSelectedColumn(colIndex);
      return newSet;
    });
  };

  const handleBulkFormatChange = (newFormat: any, bulkUpdateFn: (cols: number[], format: any) => void) => {
    const colIndices = Array.from(selectedColumns);
    bulkUpdateFn(colIndices, newFormat);
  };

  const handleBulkTypeChange = (type: DataType, bulkUpdateFn: (cols: number[], type: DataType) => void) => {
    const colIndices = Array.from(selectedColumns);
    bulkUpdateFn(colIndices, type);
  };

  return (
    <div className="overflow-x-auto">
      <table className="border-collapse" style={{ tableLayout: 'fixed' }}>
        <colgroup>
          {data.columns.map((col) => (
            <col key={col.id} style={{ width: '200px' }} />
          ))}
          <col style={{ width: '48px' }} />
        </colgroup>
        <thead>
          <tr>
            {data.columns.map((col, colIndex) => (
              <ColumnHeader
                key={col.id}
                label={data.rows[0]?.[colIndex]?.value || ""}
                dataType={col.dataType}
                columnIndex={colIndex}
                onTypeChange={(type) => {
                  if (selectedColumns.size > 1 && selectedColumns.has(colIndex)) {
                    handleBulkTypeChange(type, onBulkColumnTypeChange);
                  } else {
                    onColumnTypeChange(colIndex, type);
                  }
                }}
                onDelete={() => onDeleteColumn(colIndex)}
                onLabelChange={(label) => onColumnLabelChange(colIndex, label)}
                format={col.format}
                onFormatChange={(format) => {
                  if (selectedColumns.size > 1 && selectedColumns.has(colIndex)) {
                    handleBulkFormatChange(format, onBulkColumnFormatChange);
                  } else {
                    onColumnFormatChange(colIndex, format);
                  }
                }}
                canDelete={data.columns.length > 1}
                isSelected={selectedColumns.has(colIndex)}
                onSelectionToggle={handleColumnSelectionToggle}
              />
            ))}
            <th className="border border-gray-300 bg-gray-50"></th>
          </tr>
        </thead>
        <tbody>
          {data.rows.slice(1).map((row, rowIndex) => (
            <tr
              key={rowIndex + 1}
              className={cn(
                "group hover:bg-gray-50",
                style === "striped" && rowIndex % 2 === 0 && "bg-gray-50",
                style === "striped" && rowIndex % 2 !== 0 && "bg-white"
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
                      "cursor-text text-xs",
                      style === "compact" ? "px-2 py-0.5" : "px-3 py-1.5",
                      style === "bordered" && "border border-gray-300",
                      style === "clean" && "border-b border-gray-200",
                      style === "striped" && "border-b border-gray-200",
                      style === "compact" && "border-b border-gray-200",
                      editingCell?.row === rowIndex + 1 && editingCell?.col === colIndex
                        ? "bg-teal-50 border-teal-500"
                        : selectedColumns.has(colIndex)
                          ? "bg-teal-50"
                          : style === "striped"
                            ? ""
                            : "bg-white",
                      align === "left" && "text-left",
                      align === "center" && "text-center",
                      align === "right" && "text-right"
                    )}
                    onClick={() => handleCellClick(rowIndex + 1, colIndex)}
                  >
                    {editingCell?.row === rowIndex + 1 &&
                    editingCell?.col === colIndex ? (
                      <input
                        ref={inputRef}
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={handleCellBlur}
                        onKeyDown={handleKeyDown}
                        className="w-full bg-transparent outline-none px-0 text-xs"
                      />
                    ) : (
                      <div className="text-gray-700 truncate">
                        {formattedValue || (
                          <span className="text-gray-400">Click to edit</span>
                        )}
                      </div>
                    )}
                  </td>
                );
              })}
              <td
                className={cn(
                  "bg-gray-50 px-2 text-center",
                  style === "bordered" && "border border-gray-300",
                  (style === "clean" || style === "striped" || style === "compact") && "border-b border-gray-200"
                )}
              >
                {data.rows.length > 2 && (
                  <button
                    onClick={() => onDeleteRow(rowIndex + 1)}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                    title="Delete row"
                  >
                    <X className="h-4 w-4 text-gray-500 hover:text-red-600" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
