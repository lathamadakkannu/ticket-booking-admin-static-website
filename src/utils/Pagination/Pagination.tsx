"use client";

import { Box, Button } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        // Show first 5 pages when near start
        pages.push(1, 2, 3, 4, 5);
      } else if (currentPage >= totalPages - 2) {
        // Show last 5 pages when near end
        pages.push(totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        // Show 5 pages around current
        pages.push(currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2);
      }
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <Box className="flex justify-center items-center gap-1">
      {/* Previous Button */}
      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        variant="outlined"
        size="small"
        className="min-w-8 h-8 p-0 rounded-md border border-gray-300 text-gray-600 hover:bg-white disabled:opacity-40"
      >
        <ChevronLeftIcon fontSize="small" />
      </Button>

      {/* Page Numbers */}
      {pageNumbers.map((page) => (
        <Button
          key={page}
          onClick={() => onPageChange(page)}
          size="small"
          variant={currentPage === page ? "contained" : "outlined"}
          className={`min-w-8 h-8 p-0 rounded-md text-sm font-medium
            ${
              currentPage === page
                ? "bg-blue-600 text-white border border-blue-600 shadow-none"
                : "bg-white text-gray-600 border border-gray-300 hover:bg-white"
            }
          `}
          disableElevation
          aria-current={currentPage === page ? "page" : undefined}
        >
          {page}
        </Button>
      ))}

      {/* Next Button */}
      <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        variant="outlined"
        size="small"
        className="min-w-8 h-8 p-0 rounded-md border border-gray-300 text-gray-600 hover:bg-white disabled:opacity-40"
      >
        <ChevronRightIcon fontSize="small" />
      </Button>
    </Box>
  );
}