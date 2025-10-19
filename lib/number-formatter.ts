import { DataType, ColumnFormat } from "@/types/table";

export function formatCellValue(
  value: string,
  dataType: DataType,
  format?: ColumnFormat
): string {
  if (!value || value.trim() === "") return value;

  // For text and date, return as-is (date formatting can be added later)
  if (dataType === "text" || dataType === "date") {
    return value;
  }

  // Parse the number
  const numValue = parseFloat(value.replace(/,/g, ""));
  if (isNaN(numValue)) return value;

  const decimalPlaces = format?.decimalPlaces ?? 2;
  const showThousands = format?.showThousandsSeparator ?? true;

  // Format the number
  let formatted = numValue.toFixed(decimalPlaces);

  // Add thousands separator if enabled
  if (showThousands) {
    const parts = formatted.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    formatted = parts.join(".");
  }

  // Add currency symbol or percentage sign
  if (dataType === "currency") {
    return `$${formatted}`;
  } else if (dataType === "percentage") {
    return `${formatted}%`;
  }

  return formatted;
}
