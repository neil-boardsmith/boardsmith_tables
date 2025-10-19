"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { DataType, ColumnFormat } from "@/types/table";
import {
  Type,
  Hash,
  DollarSign,
  Calendar,
  Percent,
  Edit3,
  Trash2,
  ChevronRight,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ColumnHeaderProps {
  label: string;
  dataType: DataType;
  columnIndex: number;
  onTypeChange: (type: DataType) => void;
  onDelete: () => void;
  canDelete: boolean;
  onLabelChange: (label: string) => void;
  format?: ColumnFormat;
  onFormatChange: (format: ColumnFormat) => void;
  isSelected?: boolean;
  onSelectionToggle?: (e: React.MouseEvent, colIndex: number) => void;
}

const DATA_TYPE_OPTIONS: { type: DataType; label: string; icon: any }[] = [
  { type: "text", label: "Text", icon: Type },
  { type: "number", label: "Number", icon: Hash },
  { type: "currency", label: "Currency", icon: DollarSign },
  { type: "percentage", label: "Percentage", icon: Percent },
  { type: "date", label: "Date", icon: Calendar },
];

export function ColumnHeader({
  label,
  dataType,
  columnIndex,
  onTypeChange,
  onDelete,
  canDelete,
  onLabelChange,
  format,
  onFormatChange,
  isSelected = false,
  onSelectionToggle,
}: ColumnHeaderProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showTypeSubmenu, setShowTypeSubmenu] = useState(false);
  const [showAlignSubmenu, setShowAlignSubmenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const headerRef = useRef<HTMLTableCellElement>(null);

  const selectedType = DATA_TYPE_OPTIONS.find((opt) => opt.type === dataType);
  const Icon = selectedType?.icon || Type;

  const alignmentOptions = [
    { value: "left" as const, label: "Left", icon: AlignLeft },
    { value: "center" as const, label: "Center", icon: AlignCenter },
    { value: "right" as const, label: "Right", icon: AlignRight },
  ];

  const handleClick = (e: React.MouseEvent) => {
    // Always select the column (like Excel)
    if (onSelectionToggle) {
      onSelectionToggle(e, columnIndex);
    }
  };

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();

    // If right-clicking an unselected column, select it first
    if (!isSelected && onSelectionToggle) {
      onSelectionToggle(e, columnIndex);
    }

    // Open context menu
    setMenuPosition({ x: e.clientX, y: e.clientY });
    setShowMenu(true);
  };

  useEffect(() => {
    if (!showMenu) {
      setShowTypeSubmenu(false);
      setShowAlignSubmenu(false);
    }
  }, [showMenu]);

  const showNumberFormatting = dataType === "number" || dataType === "currency" || dataType === "percentage";
  const currentAlign = format?.align || (dataType === "number" || dataType === "currency" || dataType === "percentage" ? "right" : "left");
  const currentDecimalPlaces = format?.decimalPlaces ?? 2;
  const currentShowThousands = format?.showThousandsSeparator ?? true;

  return (
    <>
      <th
        ref={headerRef}
        onClick={handleClick}
        onContextMenu={handleRightClick}
        className={cn(
          "border border-gray-300 px-3 py-1.5 font-medium text-gray-900 cursor-pointer select-none transition-colors text-xs",
          isSelected ? "bg-teal-100 border-teal-500" : "bg-gray-50 hover:bg-gray-100",
          currentAlign === "left" && "text-left",
          currentAlign === "center" && "text-center",
          currentAlign === "right" && "text-right"
        )}
      >
        <div className={cn(
          "flex items-center gap-1.5",
          currentAlign === "left" && "justify-start",
          currentAlign === "center" && "justify-center",
          currentAlign === "right" && "justify-end"
        )}>
          <Icon className="h-3.5 w-3.5 text-gray-500 flex-shrink-0" />
          <span className="truncate">{label || `Column ${columnIndex + 1}`}</span>
        </div>
      </th>

      {/* Context Menu - rendered outside table via portal */}
      {showMenu && typeof document !== 'undefined' && createPortal(
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setShowMenu(false)}
          />
          <div
            className="fixed z-40 min-w-[220px] rounded-lg border border-gray-200 bg-white shadow-xl py-1"
            style={{
              left: `${menuPosition.x}px`,
              top: `${menuPosition.y}px`,
            }}
          >
            {/* Column Info */}
            <div className="px-3 py-2 border-b border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Icon className="h-4 w-4" />
                <span className="font-medium">{label || `Column ${columnIndex + 1}`}</span>
              </div>
              {isSelected && (
                <div className="mt-1 text-xs text-teal-600 font-medium">
                  Column selected for bulk editing
                </div>
              )}
            </div>

            {/* Edit Property */}
            <button
              onClick={() => {
                const newLabel = prompt("Column name:", label);
                if (newLabel !== null) {
                  onLabelChange(newLabel);
                }
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit property</span>
            </button>

            {/* Change Type - with submenu */}
            <div
              className="relative"
              onMouseEnter={() => setShowTypeSubmenu(true)}
              onMouseLeave={() => setShowTypeSubmenu(false)}
            >
              <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  <span>Change type</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </button>

              {/* Type Submenu */}
              {showTypeSubmenu && (
                <div className="absolute left-full top-0 ml-1 w-48 rounded-lg border border-gray-200 bg-white shadow-xl py-1">
                  {DATA_TYPE_OPTIONS.map((option) => {
                    const OptionIcon = option.icon;
                    return (
                      <button
                        key={option.type}
                        onClick={() => {
                          onTypeChange(option.type);
                          setShowMenu(false);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors",
                          dataType === option.type
                            ? "bg-gray-100 text-gray-900 font-medium"
                            : "text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        <OptionIcon className="h-4 w-4" />
                        <span>{option.label}</span>
                        {dataType === option.type && (
                          <span className="ml-auto text-teal-600">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Alignment */}
            <div
              className="relative"
              onMouseEnter={() => setShowAlignSubmenu(true)}
              onMouseLeave={() => setShowAlignSubmenu(false)}
            >
              <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  {currentAlign === "left" && <AlignLeft className="h-4 w-4" />}
                  {currentAlign === "center" && <AlignCenter className="h-4 w-4" />}
                  {currentAlign === "right" && <AlignRight className="h-4 w-4" />}
                  <span>Alignment</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </button>

              {/* Alignment Submenu */}
              {showAlignSubmenu && (
                <div className="absolute left-full top-0 ml-1 w-48 rounded-lg border border-gray-200 bg-white shadow-xl py-1">
                  {alignmentOptions.map((option) => {
                    const AlignIcon = option.icon;
                    return (
                      <button
                        key={option.value}
                        onClick={() => {
                          onFormatChange({ ...format, align: option.value });
                          setShowMenu(false);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors",
                          currentAlign === option.value
                            ? "bg-gray-100 text-gray-900 font-medium"
                            : "text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        <AlignIcon className="h-4 w-4" />
                        <span>{option.label}</span>
                        {currentAlign === option.value && (
                          <span className="ml-auto text-teal-600">✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Number Formatting - only for number/currency/percentage */}
            {showNumberFormatting && (
              <>
                <div className="px-3 py-2">
                  <label className="flex items-center justify-between text-sm text-gray-700">
                    <span>Decimal places</span>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={currentDecimalPlaces}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (!isNaN(value) && value >= 0 && value <= 10) {
                          onFormatChange({ ...format, decimalPlaces: value });
                        }
                      }}
                      className="w-16 px-2 py-1 text-sm border border-gray-300 rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </label>
                </div>

                <div className="px-3 py-2">
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={currentShowThousands}
                      onChange={(e) => {
                        onFormatChange({ ...format, showThousandsSeparator: e.target.checked });
                      }}
                      className="rounded border-gray-300"
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span>Thousands separator</span>
                  </label>
                </div>
              </>
            )}

            {/* Delete */}
            {canDelete && (
              <>
                <div className="my-1 border-t border-gray-100" />
                <button
                  onClick={() => {
                    onDelete();
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete property</span>
                </button>
              </>
            )}
          </div>
        </>,
        document.body
      )}
    </>
  );
}
