import { TableData } from "@/types/table";

export function exportToCSV(data: TableData, filename: string = "table-export.csv") {
  // Convert table data to CSV format
  const csvRows: string[] = [];

  // Add all rows (including header row)
  data.rows.forEach((row) => {
    const values = row.map((cell) => {
      // Escape quotes and wrap in quotes if contains comma, quote, or newline
      const value = cell.value.replace(/"/g, '""');
      if (value.includes(",") || value.includes('"') || value.includes("\n")) {
        return `"${value}"`;
      }
      return value;
    });
    csvRows.push(values.join(","));
  });

  const csvContent = csvRows.join("\n");

  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
