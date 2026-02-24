"use client";

import React, { ReactNode } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Box,
} from "@mui/material";
import Pagination from "@/utils/Pagination/Pagination";

export type ColumnAlign = "left" | "right" | "center";

export interface Column<Row = any> {
  id: keyof Row | string;
  label: string;
  align?: ColumnAlign;
  render?: (value: any, row: Row) => ReactNode;
  width?: string;
}

interface CommonTableProps<Row = any> {
  columns: Column<Row>[];
  data: Row[];
  actions?: (row: Row) => ReactNode;
  className?: string;
  itemsPerPage?: number;
  currentPage?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  showPagination?: boolean;
    showItemsCount?: boolean; 
}

export default function CommonTable<Row>({
  columns,
  data,
  actions,
  className = "",
  itemsPerPage = 10,
  currentPage = 1,
  totalItems,
  onPageChange,
  showPagination = true,
}: CommonTableProps<Row>) {
  const totalPages = Math.ceil((totalItems || data.length) / itemsPerPage);

  return (
    <div>
      <TableContainer
        component={Paper}
        className={`rounded-lg overflow-hidden ${className}`}
        sx={{ boxShadow: 'none', border: 'none' }}
      >
        <Table className="min-w-full">
          <TableHead>
            <TableRow className="bg-white border-b border-gray-200">
              {columns.map((col) => (
                <TableCell
                  key={col.id as React.Key}
                  align={col.align ?? "left"}
                  className="py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider"
                  style={col.width ? { width: col.width } : {}}
                  sx={{ borderBottom: '1px solid #e5e7eb' }}
                >
                  {col.label}
                </TableCell>
              ))}

              {actions && (
                <TableCell
                  align="center"  
                  className="py-4 px-6 text-xs font-semibold text-gray-600 uppercase tracking-wider text-center" 
                  sx={{ borderBottom: '1px solid #e5e7eb' }}
                >
                  Actions
                </TableCell>
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <TableRow
                  key={index}
                  className="bg-white hover:bg-gray-50 transition-colors"
                  sx={{
                    borderBottom: index < data.length - 1 ? '1px solid #f3f4f6' : 'none'
                  }}
                >
                  {columns.map((col) => (
                    <TableCell
                      key={col.id as React.Key}
                      align={col.align ?? "left"}
                      className="py-4 px-6 text-sm text-gray-800"
                      sx={{ borderBottom: 'none' }}
                    >
                      {col.render
                        ? col.render(row[col.id as keyof Row], row)
                        : String(row[col.id as keyof Row] ?? "")}
                    </TableCell>
                  ))}

                  {actions && (
                    <TableCell 
                      align="center" 
                      className="py-4 px-6 text-center" 
                      sx={{ borderBottom: 'none' }}
                    >
                      <div className="flex justify-center"> 
                        {actions(row)}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="py-12 text-center text-gray-500"
                  sx={{ borderBottom: 'none' }}
                >
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      {data.length > 0 && showPagination && totalPages > 1 && onPageChange && (
        <Box className="flex justify-center mt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </Box>
      )}
    </div>
  );
}