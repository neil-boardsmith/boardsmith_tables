import { z } from "zod";

export const DataTypeSchema = z.enum(["text", "number", "currency", "date", "percentage"]);
export type DataType = z.infer<typeof DataTypeSchema>;

export const TableStyleSchema = z.enum(["clean", "striped", "bordered", "compact"]);
export type TableStyle = z.infer<typeof TableStyleSchema>;

export const CellFormatSchema = z.object({
  bold: z.boolean().optional(),
  color: z.string().optional(),
  backgroundColor: z.string().optional(),
  align: z.enum(["left", "center", "right"]).optional(),
});
export type CellFormat = z.infer<typeof CellFormatSchema>;

export const CellDataSchema = z.object({
  value: z.string(),
  format: CellFormatSchema.optional(),
});
export type CellData = z.infer<typeof CellDataSchema>;

export const ColumnFormatSchema = z.object({
  align: z.enum(["left", "center", "right"]).optional(),
  decimalPlaces: z.number().min(0).max(10).optional(),
  showThousandsSeparator: z.boolean().optional(),
});
export type ColumnFormat = z.infer<typeof ColumnFormatSchema>;

export const ColumnDefSchema = z.object({
  id: z.string(),
  dataType: DataTypeSchema.default("text"),
  width: z.number().optional(),
  format: ColumnFormatSchema.optional(),
});
export type ColumnDef = z.infer<typeof ColumnDefSchema>;

export const TableDataSchema = z.object({
  columns: z.array(ColumnDefSchema),
  rows: z.array(z.array(CellDataSchema)),
  presentationMode: z.boolean().default(false),
  style: TableStyleSchema.default("clean"),
});
export type TableData = z.infer<typeof TableDataSchema>;
