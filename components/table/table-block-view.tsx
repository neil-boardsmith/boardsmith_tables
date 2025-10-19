"use client";

import { NodeViewWrapper } from "@tiptap/react";
import { useState, useCallback, useRef } from "react";
import { TableData, CellData, DataType } from "@/types/table";
import { TableEditor } from "./table-editor";
import { TablePresentation } from "./table-presentation";
import { TableToolbar } from "./table-toolbar";
import { parseCSV } from "@/lib/csv-parser";
import { parsePastedData } from "@/lib/paste-parser";
import { exportToCSV } from "@/lib/csv-exporter";

interface TableBlockViewProps {
  node: any;
  updateAttributes: (attributes: any) => void;
  deleteNode: () => void;
}

export function TableBlockView({ node, updateAttributes, deleteNode }: TableBlockViewProps) {
  const tableData: TableData = node.attrs.data;
  const [presentationMode, setPresentationMode] = useState(tableData.presentationMode);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateData = useCallback(
    (newData: Partial<TableData>) => {
      updateAttributes({
        data: { ...tableData, ...newData },
      });
    },
    [tableData, updateAttributes]
  );

  const handleStyleChange = useCallback(
    (style: string) => {
      handleUpdateData({ style: style as any });
    },
    [handleUpdateData]
  );

  const handleCellEdit = useCallback(
    (rowIndex: number, colIndex: number, value: string) => {
      const newRows = [...tableData.rows];
      newRows[rowIndex] = [...newRows[rowIndex]];
      newRows[rowIndex][colIndex] = { ...newRows[rowIndex][colIndex], value };
      handleUpdateData({ rows: newRows });
    },
    [tableData.rows, handleUpdateData]
  );

  const handleAddRow = useCallback(() => {
    const newRow: CellData[] = tableData.columns.map(() => ({ value: "" }));
    handleUpdateData({ rows: [...tableData.rows, newRow] });
  }, [tableData.columns, tableData.rows, handleUpdateData]);

  const handleAddColumn = useCallback(() => {
    const newColumn = { id: `col-${Date.now()}`, dataType: "text" as const };
    const newRows = tableData.rows.map((row) => [...row, { value: "" }]);
    handleUpdateData({
      columns: [...tableData.columns, newColumn],
      rows: newRows,
    });
  }, [tableData, handleUpdateData]);

  const handleDeleteRow = useCallback(
    (rowIndex: number) => {
      if (tableData.rows.length <= 1) return;
      const newRows = tableData.rows.filter((_, i) => i !== rowIndex);
      handleUpdateData({ rows: newRows });
    },
    [tableData.rows, handleUpdateData]
  );

  const handleDeleteColumn = useCallback(
    (colIndex: number) => {
      if (tableData.columns.length <= 1) return;
      const newColumns = tableData.columns.filter((_, i) => i !== colIndex);
      const newRows = tableData.rows.map((row) => row.filter((_, i) => i !== colIndex));
      handleUpdateData({ columns: newColumns, rows: newRows });
    },
    [tableData, handleUpdateData]
  );

  const handleColumnTypeChange = useCallback(
    (colIndex: number, type: DataType) => {
      const newColumns = [...tableData.columns];
      newColumns[colIndex] = { ...newColumns[colIndex], dataType: type };
      handleUpdateData({ columns: newColumns });
    },
    [tableData.columns, handleUpdateData]
  );

  const handleColumnLabelChange = useCallback(
    (colIndex: number, label: string) => {
      const newRows = [...tableData.rows];
      newRows[0] = [...newRows[0]];
      newRows[0][colIndex] = { ...newRows[0][colIndex], value: label };
      handleUpdateData({ rows: newRows });
    },
    [tableData.rows, handleUpdateData]
  );

  const handleColumnFormatChange = useCallback(
    (colIndex: number, format: any) => {
      const newColumns = [...tableData.columns];
      newColumns[colIndex] = { ...newColumns[colIndex], format };
      handleUpdateData({ columns: newColumns });
    },
    [tableData.columns, handleUpdateData]
  );

  const handleBulkColumnFormatChange = useCallback(
    (colIndices: number[], newFormat: any) => {
      const newColumns = [...tableData.columns];
      colIndices.forEach((colIndex) => {
        const existingFormat = newColumns[colIndex].format || {};
        newColumns[colIndex] = { ...newColumns[colIndex], format: { ...existingFormat, ...newFormat } };
      });
      handleUpdateData({ columns: newColumns });
    },
    [tableData.columns, handleUpdateData]
  );

  const handleBulkColumnTypeChange = useCallback(
    (colIndices: number[], type: DataType) => {
      const newColumns = [...tableData.columns];
      colIndices.forEach((colIndex) => {
        newColumns[colIndex] = { ...newColumns[colIndex], dataType: type };
      });
      handleUpdateData({ columns: newColumns });
    },
    [tableData.columns, handleUpdateData]
  );

  const handlePaste = useCallback(
    async (event: React.ClipboardEvent) => {
      const text = event.clipboardData.getData("text/plain");
      if (!text) return;

      const parsedData = parsePastedData(text);
      if (parsedData) {
        event.preventDefault();
        handleUpdateData(parsedData);
      }
    },
    [handleUpdateData]
  );

  const handleDrop = useCallback(
    async (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragging(false);

      const file = event.dataTransfer.files[0];
      if (!file) return;

      if (file.type === "text/csv" || file.name.endsWith(".csv")) {
        const parsedData = await parseCSV(file);
        if (parsedData) {
          handleUpdateData(parsedData);
        }
      }
    },
    [handleUpdateData]
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileSelect = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const parsedData = await parseCSV(file);
      if (parsedData) {
        handleUpdateData(parsedData);
      }
    },
    [handleUpdateData]
  );

  const togglePresentationMode = useCallback(() => {
    const newMode = !presentationMode;
    setPresentationMode(newMode);
    handleUpdateData({ presentationMode: newMode });
  }, [presentationMode, handleUpdateData]);

  const handleExportCSV = useCallback(() => {
    exportToCSV(tableData);
  }, [tableData]);

  return (
    <NodeViewWrapper className="table-block-wrapper my-6">
      <div
        className={`relative rounded-lg border ${
          isDragging
            ? "border-teal-500 bg-teal-50"
            : "border-gray-200 bg-white"
        } p-4 shadow-sm transition-colors`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onPaste={handlePaste}
      >
        <TableToolbar
          onAddRow={handleAddRow}
          onAddColumn={handleAddColumn}
          onImportCSV={() => fileInputRef.current?.click()}
          onExportCSV={handleExportCSV}
          onTogglePresentation={togglePresentationMode}
          presentationMode={presentationMode}
          onStyleChange={handleStyleChange}
          currentStyle={tableData.style || "clean"}
        />

        {presentationMode ? (
          <TablePresentation data={tableData} />
        ) : (
          <TableEditor
            data={tableData}
            onCellEdit={handleCellEdit}
            onDeleteRow={handleDeleteRow}
            onDeleteColumn={handleDeleteColumn}
            onColumnTypeChange={handleColumnTypeChange}
            onColumnLabelChange={handleColumnLabelChange}
            onColumnFormatChange={handleColumnFormatChange}
            onBulkColumnFormatChange={handleBulkColumnFormatChange}
            onBulkColumnTypeChange={handleBulkColumnTypeChange}
          />
        )}

        {/* Delete button - Fixed in bottom right */}
        {!presentationMode && (
          <button
            onClick={deleteNode}
            className="absolute -bottom-2 -right-2 rounded-full bg-red-500 p-2 text-white shadow-lg hover:bg-red-600 transition-colors"
            title="Delete table"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleFileSelect}
        />

        {isDragging && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-lg bg-teal-500/10">
            <p className="text-lg font-medium text-teal-700">
              Drop CSV file to import
            </p>
          </div>
        )}
      </div>
    </NodeViewWrapper>
  );
}
