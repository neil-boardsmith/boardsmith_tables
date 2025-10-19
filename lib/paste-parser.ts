import { TableData } from "@/types/table";

export function parsePastedData(text: string): Partial<TableData> | null {
  // Split by newlines
  const rows = text
    .split(/\r?\n/)
    .filter((row) => row.trim() !== "");

  if (rows.length === 0) return null;

  // Try to detect delimiter (tab for Excel/Sheets, comma for CSV)
  const detectDelimiter = (line: string): string => {
    if (line.includes("\t")) return "\t";
    if (line.includes(",")) return ",";
    return "\t";
  };

  const delimiter = detectDelimiter(rows[0]);

  // Parse rows
  const parsedRows = rows.map((row) =>
    row.split(delimiter).map((cell) => cell.trim())
  );

  // Normalize column count
  const numCols = Math.max(...parsedRows.map((row) => row.length));

  // Only process if we have at least 2x2 data (looks like a table)
  if (parsedRows.length < 2 || numCols < 2) return null;

  // Generate columns
  const columns = Array.from({ length: numCols }, (_, i) => ({
    id: `col-${i + 1}`,
    dataType: "text" as const,
  }));

  // Convert to cell data format
  const tableRows = parsedRows.map((row) =>
    Array.from({ length: numCols }, (_, i) => ({
      value: row[i] || "",
    }))
  );

  return {
    columns,
    rows: tableRows,
  };
}
