"use client";

import React, { useState } from "react";
import { Box, Typography, Paper, Avatar, MenuItem } from "@mui/material";
import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CustomButton from "@/components/CustomButton/CustomButton";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CommonTable, { Column } from "@/components/CommonTable/CommonTable";

export default function ParkingReports() {

    const stats = [
        { value: "3,654", label: "TOTAL VEHICLES" },
        { value: "₹1.8L", label: "TOTAL REVENUE" },
        { value: "3.2 hrs", label: "AVERAGE DURATION" },
        { value: "6-9 PM", label: "PEAK TIME" },
    ];

    const initialParkingData = [
        { id: 1, date: "Nov 17, 2025", twoWheelerCount: 147, twoWheelerRevenue: "8,820.00", fourWheelerCount: 168, fourWheelerRevenue: "33,600.00", totalRevenue: "42,420.00" },
        { id: 2, date: "Nov 16, 2025", twoWheelerCount: 152, twoWheelerRevenue: "9,120.00", fourWheelerCount: 172, fourWheelerRevenue: "34,400.00", totalRevenue: "43,520.00" },
        { id: 3, date: "Nov 15, 2025", twoWheelerCount: 138, twoWheelerRevenue: "8,280.00", fourWheelerCount: 154, fourWheelerRevenue: "30,800.00", totalRevenue: "39,080.00" },
        { id: 4, date: "Nov 14, 2025", twoWheelerCount: 145, twoWheelerRevenue: "8,700.00", fourWheelerCount: 165, fourWheelerRevenue: "33,000.00", totalRevenue: "41,700.00" },
        { id: 5, date: "Nov 13, 2025", twoWheelerCount: 130, twoWheelerRevenue: "7,800.00", fourWheelerCount: 148, fourWheelerRevenue: "29,600.00", totalRevenue: "37,400.00" },
        { id: 6, date: "Nov 12, 2025", twoWheelerCount: 142, twoWheelerRevenue: "8,520.00", fourWheelerCount: 160, fourWheelerRevenue: "32,000.00", totalRevenue: "40,520.00" },
        { id: 7, date: "Nov 10, 2025", twoWheelerCount: 140, twoWheelerRevenue: "8,400.00", fourWheelerCount: 162, fourWheelerRevenue: "32,400.00", totalRevenue: "40,800.00" },
        { id: 8, date: "Nov 9, 2025", twoWheelerCount: 128, twoWheelerRevenue: "7,680.00", fourWheelerCount: 150, fourWheelerRevenue: "30,000.00", totalRevenue: "37,680.00" },
        { id: 9, date: "Nov 8, 2025", twoWheelerCount: 155, twoWheelerRevenue: "9,300.00", fourWheelerCount: 170, fourWheelerRevenue: "34,000.00", totalRevenue: "43,300.00" },
        { id: 10, date: "Nov 7, 2025", twoWheelerCount: 135, twoWheelerRevenue: "8,100.00", fourWheelerCount: 158, fourWheelerRevenue: "31,600.00", totalRevenue: "39,700.00" },
    ];

    const [parkingData, setParkingData] = useState(initialParkingData);
    const [searchText, setSearchText] = useState("");
    const [vehicleType, setVehicleType] = useState("all");
    const [fromDate, setFromDate] = useState("01/11/2025");
    const [toDate, setToDate] = useState("17/11/2025");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Vehicle type options
    const vehicleTypes = ["all", "2-wheeler", "4-wheeler"];


    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleVehicleTypeChange = (e: any) => {
        setVehicleType(e.target.value);
        setCurrentPage(1);
    };

    const handleFromDateChange = (e: any) => setFromDate(e.target.value);
    const handleToDateChange = (e: any) => setToDate(e.target.value);

    // Filter parking data based on all filters
    const filteredParkingData = parkingData.filter(item => {
        const matchesSearch = searchText === "" ||
            item.date.toLowerCase().includes(searchText.toLowerCase());

        const matchesVehicleType = vehicleType === "all" ||
            (vehicleType === "2-wheeler" && item.twoWheelerCount > 0) ||
            (vehicleType === "4-wheeler" && item.fourWheelerCount > 0);

        return matchesSearch && matchesVehicleType;
    });

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentParkingData = filteredParkingData.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const columns: Column<typeof initialParkingData[0]>[] = [
        {
            id: "date",
            label: "DATE",
            align: "left",
            render: (value) => (
                <Typography className="font-medium text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "twoWheelerCount",
            label: "2-WHEELER COUNT",
            align: "center",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "twoWheelerRevenue",
            label: "2-WHEELER REVENUE (₹)",
            align: "right",
            render: (value) => (
                <Typography className="text-gray-700 font-medium">
                    {value}
                </Typography>
            ),
        },
        {
            id: "fourWheelerCount",
            label: "4-WHEELER COUNT",
            align: "center",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "fourWheelerRevenue",
            label: "4-WHEELER REVENUE (₹)",
            align: "right",
            render: (value) => (
                <Typography className="text-gray-700 font-medium">
                    {value}
                </Typography>
            ),
        },
        {
            id: "totalRevenue",
            label: "TOTAL REVENUE (₹)",
            align: "right",
            render: (value) => (
                <Typography className="text-gray-700 font-medium">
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
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Parking Revenue Reports</Typography>
                        <Typography variant="subtitle1" className="text-gray-600 text-base mt-2">
                            Monday, November 17, 2025 | Phoenix Theatre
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

                {/* Filter Section */}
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
                                InputLabelProps={{ shrink: true }}
                            />
                        </Box>

                        {/* To Date */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">To Date</Typography>
                            <CustomTextField
                                type="date"
                                value={toDate}
                                onChange={(e) => handleToDateChange(e)}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Box>

                        {/* Vehicle Type Dropdown */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Vehicle Type</Typography>
                            <CustomSelect value={vehicleType} onChange={handleVehicleTypeChange}>
                                {vehicleTypes.map((type, index) => (
                                    <MenuItem key={index} value={type}>
                                        {type === "all" ? "All Types" :
                                            type === "2-wheeler" ? "2-Wheeler" : "4-Wheeler"}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        <Box className="flex justify-end mt-6">
                            <CustomButton
                                color="primary"
                                size="small"
                                className="rounded-lg px-6 py-3 items-center gap-2"
                            >
                                Generate Report
                            </CustomButton>
                        </Box>
                    </Box>


                </Paper>

                {/* Stats Cards - Updated with parking metrics */}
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

                {/* Parking Reports Table */}
                <Paper elevation={3} className="p-6 rounded-xl bg-white">
                    {/* Title above the table */}
                    <Typography variant="h6" className="font-bold text-gray-900 mb-4 text-lg">
                        Daily Parking Report
                    </Typography>

                    <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <Box className="w-full md:w-1/2">
                            <CustomTextField
                                placeholder="Search By Date..."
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
                        data={currentParkingData}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredParkingData.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}
                    />

                    {/* Show message when no data found */}
                    {filteredParkingData.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-lg">
                                No parking records found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </ClientAppLayout>
    );
}