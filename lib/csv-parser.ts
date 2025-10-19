import Papa from "papaparse";
import { TableData } from "@/types/table";

export async function parseCSV(file: File): Promise<Partial<TableData> | null> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      complete: (results) => {
        if (!results.data || results.data.length === 0) {
          resolve(null);
          return;
        }

        const rows = results.data as string[][];

        // Filter out empty rows
        const nonEmptyRows = rows.filter((row) =>
          row.some((cell) => cell && cell.trim() !== "")
        );

        if (nonEmptyRows.length === 0) {
          resolve(null);
          return;
        }

        // Determine number of columns from first row
        const numCols = Math.max(...nonEmptyRows.map((row) => row.length));

        // Generate columns
        const columns = Array.from({ length: numCols }, (_, i) => ({
          id: `col-${i + 1}`,
          dataType: "text" as const,
        }));

        // Convert to cell data format
        const tableRows = nonEmptyRows.map((row) =>
          Array.from({ length: numCols }, (_, i) => ({
            value: row[i] || "",
          }))
        );

        resolve({
          columns,
          rows: tableRows,
        });
      },
      error: (error) => {
        console.error("CSV parsing error:", error);
        resolve(null);
      },
    });
  });
}
