"use client";

import React, { useState } from "react";
import { Box, Typography, Paper, Avatar, MenuItem } from "@mui/material";

import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CustomButton from "@/components/CustomButton/CustomButton";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CommonTable, { Column } from "@/components/CommonTable/CommonTable";

export default function CanteenReports() {

    const stats = [
        { value: "8,459", label: "TOTAL ITEMS SOLD" },
        { value: "₹12.3L", label: "TOTAL REVENUE" },
        { value: "₹245", label: "AVERAGE ORDER VALUE" },
        { value: "Popcorn", label: "TOP SELLING ITEM" },
    ];

    const initialCanteenItems = [
        { id: 1, itemName: "Butter Popcorn (Large)", category: "Popcorn", quantitySold: "1,247", unitPrice: "280.00", totalRevenue: "3,49,160.00", percentage: "28.4" },
        { id: 2, itemName: "Cora Cola (500ml)", category: "Beverages", quantitySold: "2,154", unitPrice: "80.00", totalRevenue: "17,72,480.00", percentage: "14.0" },
        { id: 3, itemName: "Masala Popcorn (Medium)", category: "Popcorn", quantitySold: "987", unitPrice: "220.00", totalRevenue: "2,17,140.00", percentage: "17.6" },
        { id: 4, itemName: "Nachos with Cheese", category: "Snacks", quantitySold: "654", unitPrice: "180.00", totalRevenue: "1,17,720.00", percentage: "9.5" },
        { id: 5, itemName: "Mineral Water (1L)", category: "Beverages", quantitySold: "1,850", unitPrice: "40.00", totalRevenue: "74,000.00", percentage: "6.0" },
        { id: 6, itemName: "French Fries", category: "Snacks", quantitySold: "523", unitPrice: "150.00", totalRevenue: "78,450.00", percentage: "6.4" },
        { id: 7, itemName: "Ice Cream Cone", category: "Desserts", quantitySold: "412", unitPrice: "120.00", totalRevenue: "49,440.00", percentage: "4.0" },
        { id: 8, itemName: "Chocolate Bar", category: "Confectionery", quantitySold: "389", unitPrice: "90.00", totalRevenue: "35,010.00", percentage: "2.8" },
        { id: 9, itemName: "Hot Dog", category: "Snacks", quantitySold: "287", unitPrice: "200.00", totalRevenue: "57,400.00", percentage: "4.7" },
        { id: 10, itemName: "Coffee (Regular)", category: "Beverages", quantitySold: "456.00", unitPrice: "100", totalRevenue: "45,600.00", percentage: "3.7" },
    ];

    const [canteenItems, setCanteenItems] = useState(initialCanteenItems);
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("All Categories");
    const [counter, setCounter] = useState("All Counters");
    const [reportType, setReportType] = useState("All Types");
    const [fromDate, setFromDate] = useState("01/11/2025");
    const [toDate, setToDate] = useState("17/11/2025");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const categories = ["All Categories", "Popcorn", "Beverages", "Snacks", "Desserts", "Confectionery"];
    const counters = ["All Counters", "Counter 1", "Counter 2", "Counter 3", "Counter 4"];
    const reportTypes = ["All Types", "Item-wise", "Category-wise", "Time-wise", "Counter-wise"];

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleCategoryChange = (e: any) => {
        setCategory(e.target.value);
        setCurrentPage(1);
    };

    const handleCounterChange = (e: any) => {
        setCounter(e.target.value);
        setCurrentPage(1);
    };

    const handleReportTypeChange = (e: any) => {
        setReportType(e.target.value);
        setCurrentPage(1);
    };

    const handleFromDateChange = (e: any) => setFromDate(e.target.value);
    const handleToDateChange = (e: any) => setToDate(e.target.value);

    // Filter items based on all filters
    const filteredItems = canteenItems.filter(item => {
        const matchesSearch = searchText === "" ||
            item.itemName.toLowerCase().includes(searchText.toLowerCase()) ||
            item.category.toLowerCase().includes(searchText.toLowerCase());

        const matchesCategory = category === "All Categories" || item.category === category;
        const matchesCounter = counter === "All Counters" || true;

        return matchesSearch && matchesCategory && matchesCounter;
    });

    // Get current page items
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const columns: Column<typeof initialCanteenItems[0]>[] = [
        {
            id: "itemName",
            label: "ITEM NAME",
            align: "left",
            render: (value) => (
                <Typography className="font-medium text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "category",
            label: "CATEGORY",
            align: "left",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "quantitySold",
            label: "QUANTITY SOLD",
            align: "center",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "unitPrice",
            label: "UNIT PRICE (₹)",
            align: "right",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "totalRevenue",
            label: "TOTAL REVENUE (₹)",
            align: "right",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "percentage",
            label: "% OF TOTAL",
            align: "right",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
    ];

    return (
        <ClientAppLayout>
            <Box>
                {/* Header */}
                <Paper elevation={3} className="mb-8 p-7 rounded-xl flex items-center justify-between">
                    <Box>
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Canteen Reports</Typography>
                        <Typography variant="subtitle1" className="text-gray-600 text-base mt-2">
                            Monday, November 17, 2025 | Phoenix Theatre, Downtown Mumbai
                        </Typography>
                    </Box>
                    <Box className="flex items-center gap-4">
                        <Avatar style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
                            RA
                        </Avatar>
                        <Box>
                            <Typography className="font-bold text-base">Rajesh Kumar</Typography>
                            <Typography className="text-gray-600 text-xs">Theatre Admin</Typography>
                        </Box>
                    </Box>
                </Paper>

                {/* Filter Section - Updated to match canteen filters */}
                <Paper elevation={3} className="mb-6 p-6 rounded-xl bg-white">
                    <Typography variant="h6" className="font-bold text-gray-900 mb-6 text-lg">
                        Filter Reports
                    </Typography>

                    <Box className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
                        {/* From Date */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">From Date</Typography>
                            <CustomTextField
                                type="date"
                                value={fromDate}
                                onChange={(e) => handleFromDateChange(e)}
                                placeholder="DD/MM/YYYY"
                            />
                        </Box>

                        {/* To Date */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">To Date</Typography>
                            <CustomTextField
                                type="date"
                                value={toDate}
                                onChange={(e) => handleToDateChange(e)}
                                placeholder="DD/MM/YYYY"
                            />
                        </Box>

                        {/* Category Dropdown */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Category</Typography>
                            <CustomSelect value={category} onChange={handleCategoryChange}>
                                {categories.map((categoryItem, index) => (
                                    <MenuItem key={index} value={categoryItem}>
                                        {categoryItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        {/* Counter Dropdown */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Counter</Typography>
                            <CustomSelect value={counter} onChange={handleCounterChange}>
                                {counters.map((counterItem, index) => (
                                    <MenuItem key={index} value={counterItem}>
                                        {counterItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>
                    </Box>

                    {/* Report Type and Generate Report Button in the same row */}
                    <Box className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-6">
                        <Box className="flex items-center gap-4">
                            <Box>
                                <Typography className="text-sm text-gray-600 mb-2">Report Type</Typography>
                                <CustomSelect
                                    value={reportType}
                                    onChange={handleReportTypeChange}
                                    sx={{ minWidth: 200 }}
                                >
                                    {reportTypes.map((type, index) => (
                                        <MenuItem key={index} value={type}>
                                            {type}
                                        </MenuItem>
                                    ))}
                                </CustomSelect>
                            </Box>

                            <Box className="mt-6">
                                <CustomButton
                                    color="primary"
                                    size="small"
                                    className="rounded-lg px-6 py-3 items-center gap-2"
                                >
                                    Generate Report
                                </CustomButton>
                            </Box>
                        </Box>
                    </Box>
                </Paper>

                <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map(({ value, label }, index) => (
                        <Paper
                            key={index}
                            elevation={3}
                            className="p-6 rounded-xl bg-white border border-gray-200"
                        >
                            <Typography className="text-2xl font-bold text-gray-900">{value}</Typography>
                            <Typography variant="body2" className="text-sm text-gray-600 mt-2 font-medium">{label}</Typography>
                        </Paper>
                    ))}
                </Box>

                <Paper elevation={3} className="p-6 rounded-xl bg-white">
                    <Typography variant="h6" className="font-bold text-gray-900 mb-4 text-lg">
                        Item-wise Sales Report
                    </Typography>

                    <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <Box className="w-full md:w-1/2">
                            <CustomTextField
                                placeholder="Search by item or category..."
                                value={searchText}
                                onChange={handleSearchChange}
                            />
                        </Box>

                        {/* Action Buttons */}
                        <Box className="flex gap-4">
                            <CustomButton
                                variant="outlined"
                                className="border-green-600 text-green-600 hover:bg-green-50 px-6 py-2 rounded-lg"
                            >
                                Export Excel
                            </CustomButton>
                            <CustomButton
                                variant="outlined"
                                className="border-red-600 text-red-600 hover:bg-red-50 px-6 py-2 rounded-lg"
                            >
                                Export PDF
                            </CustomButton>
                        </Box>
                    </Box>

                    {/* CommonTable Component with Pagination */}
                    <CommonTable
                        columns={columns}
                        data={currentItems}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredItems.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}
                    />

                    {/* Show message when no items found */}
                    {filteredItems.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-lg">
                                No items found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </ClientAppLayout>
    );
}