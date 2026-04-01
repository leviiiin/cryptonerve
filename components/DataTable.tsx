import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { cn } from "@/utils/utils";

const DataTable = <T,>({ columns, data, rowKey, tableClassName, headerRowClassName, headerCellClassName, bodyCellClassName, headerClassName, bodyRowClassName }: DataTableProps<T>) => {
  return (
    <Table className={cn('custom-scrollbar', tableClassName)}>
      <TableHeader className={headerClassName}>
        <TableRow
          className={cn(headerRowClassName)}
          style={{
            background: "#d4d0c8",
            borderBottom: "2px solid #808080",
          }}
        >
          {columns.map((column, i) => (
            <TableHead
              key={i}
              className={cn('py-2 first:pl-3 last:pr-3', headerCellClassName, column.headClassName)}
              style={{
                background: "#d4d0c8",
                color: "#000000",
                fontSize: "11px",
                fontWeight: "bold",
                fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
                borderBottom: "2px solid #808080",
                borderRight: "1px solid #c0bdb4",
              }}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, rowIndex) => (
          <TableRow
            key={rowKey(row, rowIndex)}
            className={cn('relative', bodyRowClassName)}
            style={{
              background: rowIndex % 2 === 0 ? "#ece9d8" : "#f5f4ef",
              borderBottom: "1px solid #d4d0c8",
              transition: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLTableRowElement).style.background = "#0a246a";
              (e.currentTarget as HTMLTableRowElement).querySelectorAll('td, td *').forEach((el) => {
                (el as HTMLElement).style.color = "#ffffff";
              });
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLTableRowElement).style.background = rowIndex % 2 === 0 ? "#ece9d8" : "#f5f4ef";
              (e.currentTarget as HTMLTableRowElement).querySelectorAll('td, td *').forEach((el) => {
                (el as HTMLElement).style.color = "";
              });
            }}
          >
            {columns.map((column, columnIndex) => (
              <TableCell
                key={columnIndex}
                className={cn('py-2 first:pl-3 last:pr-3 font-normal', bodyCellClassName, column.cellClassName)}
                style={{
                  fontSize: "11px",
                  fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
                  borderRight: "1px solid #d4d0c8",
                }}
              >
                {column.cell(row, rowIndex)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default DataTable;
