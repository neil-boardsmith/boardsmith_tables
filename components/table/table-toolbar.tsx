"use client";

import { Rows, Columns, Upload, Download } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { TableStyle } from "@/types/table";
import { cn } from "@/lib/utils";

interface TableToolbarProps {
  onAddRow: () => void;
  onAddColumn: () => void;
  onImportCSV: () => void;
  onExportCSV: () => void;
  onTogglePresentation: () => void;
  presentationMode: boolean;
  onStyleChange: (style: TableStyle) => void;
  currentStyle: TableStyle;
}

export function TableToolbar({
  onAddRow,
  onAddColumn,
  onImportCSV,
  onExportCSV,
  onTogglePresentation,
  presentationMode,
  onStyleChange,
  currentStyle,
}: TableToolbarProps) {
  const Button = ({
    onClick,
    children,
    className,
  }: {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors bg-gray-100 text-gray-700 hover:bg-gray-200",
        className
      )}
    >
      {children}
    </button>
  );

  const styleOptions: { value: TableStyle; label: string }[] = [
    { value: "clean", label: "Clean" },
    { value: "striped", label: "Striped" },
    { value: "bordered", label: "Bordered" },
    { value: "compact", label: "Compact" },
  ];

  return (
    <div className="mb-4 flex items-center gap-2 border-b border-gray-200 pb-4">
      {!presentationMode && (
        <>
          <Button onClick={onAddRow}>
            <Rows className="h-4 w-4" />
            Add Row
          </Button>

          <Button onClick={onAddColumn}>
            <Columns className="h-4 w-4" />
            Add Column
          </Button>

          <Button onClick={onImportCSV}>
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>

          <Button onClick={onExportCSV}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>

          {/* Style Selector */}
          <div className="relative">
            <select
              value={currentStyle}
              onChange={(e) => onStyleChange(e.target.value as TableStyle)}
              className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 border-none outline-none cursor-pointer"
            >
              {styleOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="flex-1" />

      {/* Toggle Switch - Fixed position in top right */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">
          {presentationMode ? "Presentation" : "Edit"}
        </span>
        <Switch checked={presentationMode} onCheckedChange={onTogglePresentation} />
      </div>
    </div>
  );
}
