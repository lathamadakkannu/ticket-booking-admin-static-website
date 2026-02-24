"use client";

import React, { useState } from "react";
import { Box, Typography, Paper, Avatar, MenuItem } from "@mui/material";
import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CustomButton from "@/components/CustomButton/CustomButton";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CommonTable, { Column } from "@/components/CommonTable/CommonTable";

export default function TicketsReports() {
    const stats = [
        { value: "12,847", label: "TOTAL TICKETS SOLD" },
        { value: "₹24.6L", label: "TOTAL REVENUE" },
        { value: "₹192", label: "AVERAGE TICKET PRICE" },
        { value: "68%", label: "OCCUPANCY RATE" },
    ];

    const initialTickets = [
        { id: 1, date: "Nov 17, 2025", movieName: "Jawan", showTime: "10:00 AM", screen: "Screen 1", ticketsSold: 287, online: 245, counter: 42, revenue: "54,960.00" },
        { id: 2, date: "Nov 17, 2025", movieName: "Pathaan", showTime: "1:30 PM", screen: "Screen 2", ticketsSold: 312, online: 278, counter: 34, revenue: "62,400.00" },
        { id: 3, date: "Nov 17, 2025", movieName: "Dunki", showTime: "5:00 PM", screen: "Screen 3", ticketsSold: 298, online: 265, counter: 33, revenue: "59,600.00" },
        { id: 4, date: "Nov 17, 2025", movieName: "Jawan", showTime: "9:00 PM", screen: "Screen 1", ticketsSold: 341, online: 312, counter: 29, revenue: "75,420.00" },
        { id: 5, date: "Nov 16, 2025", movieName: "Pathaan", showTime: "10:00 AM", screen: "Screen 2", ticketsSold: 265, online: 231, counter: 34, revenue: "53,000.00" },
        { id: 6, date: "Nov 16, 2025", movieName: "Dunki", showTime: "2:00 PM", screen: "Screen 3", ticketsSold: 234, online: 200, counter: 34, revenue: "46,800.00" },
        { id: 7, date: "Nov 16, 2025", movieName: "Jawan", showTime: "6:00 PM", screen: "Screen 1", ticketsSold: 289, online: 250, counter: 39, revenue: "57,800.00" },
        { id: 8, date: "Nov 15, 2025", movieName: "Pathaan", showTime: "11:00 AM", screen: "Screen 2", ticketsSold: 276, online: 240, counter: 36, revenue: "55,200.00" },
        { id: 9, date: "Nov 15, 2025", movieName: "Dunki", showTime: "3:00 PM", screen: "Screen 3", ticketsSold: 254, online: 220, counter: 34, revenue: "50,800.00" },
        { id: 10, date: "Nov 15, 2025", movieName: "Jawan", showTime: "8:00 PM", screen: "Screen 1", ticketsSold: 312, online: 280, counter: 32, revenue: "62,400.00" },
    ];

    const [tickets, setTickets] = useState(initialTickets);
    const [searchText, setSearchText] = useState("");
    const [movie, setMovie] = useState("all");
    const [screen, setScreen] = useState("all");
    const [bookingType, setBookingType] = useState("all");
    const [fromDate, setFromDate] = useState("01/11/2025");
    const [toDate, setToDate] = useState("17/11/2025");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Get unique values for filters
    const movies = ["all", ...new Set(tickets.map(ticket => ticket.movieName))];
    const screens = ["all", ...new Set(tickets.map(ticket => ticket.screen))];
    const bookingTypes = ["all", "online", "counter", "mobile"];

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleMovieChange = (e: any) => {
        setMovie(e.target.value);
        setCurrentPage(1);
    };

    const handleScreenChange = (e: any) => {
        setScreen(e.target.value);
        setCurrentPage(1);
    };

    const handleBookingTypeChange = (e: any) => {
        setBookingType(e.target.value);
        setCurrentPage(1);
    };

    const handleFromDateChange = (e: any) => setFromDate(e.target.value);
    const handleToDateChange = (e: any) => setToDate(e.target.value);

    // Filter tickets based on all filters
    const filteredTickets = tickets.filter(ticket => {
        const matchesSearch = searchText === "" ||
            ticket.movieName.toLowerCase().includes(searchText.toLowerCase()) ||
            ticket.date.toLowerCase().includes(searchText.toLowerCase());

        const matchesMovie = movie === "all" || ticket.movieName === movie;
        const matchesScreen = screen === "all" || ticket.screen === screen;

        // Booking type filter logic
        const matchesBookingType = bookingType === "all" ||
            (bookingType === "online" && ticket.online > 0) ||
            (bookingType === "counter" && ticket.counter > 0);

        return matchesSearch && matchesMovie && matchesScreen && matchesBookingType;
    });

    // Get current page items
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentTickets = filteredTickets.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Table columns configuration - Matching image exactly
    const columns: Column<typeof initialTickets[0]>[] = [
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
            id: "movieName",
            label: "MOVIE NAME",
            align: "left",
            render: (value) => (
                <Typography className="font-medium text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "showTime",
            label: "SHOW TIME",
            align: "left",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "screen",
            label: "SCREEN",
            align: "left",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "ticketsSold",
            label: "TICKETS SOLD",
            align: "center",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "online",
            label: "ONLINE",
            align: "center",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "counter",
            label: "COUNTER",
            align: "center",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "revenue",
            label: "REVENUE (₹)",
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
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Ticket Sales Reports</Typography>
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

                        {/* Movie Dropdown */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Movie</Typography>
                            <CustomSelect value={movie} onChange={handleMovieChange}>
                                {movies.map((movieItem, index) => (
                                    <MenuItem key={index} value={movieItem}>
                                        {movieItem === "all" ? "All Movies" : movieItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        {/* Screen Dropdown */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Screen</Typography>
                            <CustomSelect value={screen} onChange={handleScreenChange}>
                                {screens.map((screenItem, index) => (
                                    <MenuItem key={index} value={screenItem}>
                                        {screenItem === "all" ? "All Screens" : screenItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>
                    </Box>

                    {/* Booking Type and Generate Report Button */}
                    <Box className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-6">
                        <Box className="flex items-center gap-4">
                            <Box>
                                <Typography className="text-sm text-gray-600 mb-2">Booking Type</Typography>
                                <CustomSelect
                                    value={bookingType}
                                    onChange={handleBookingTypeChange}
                                    sx={{ minWidth: 200 }}
                                >
                                    {bookingTypes.map((type, index) => (
                                        <MenuItem key={index} value={type}>
                                            {type === "all" ? "All Types" :
                                                type === "online" ? "Online" :
                                                    type === "counter" ? "Counter" : "Mobile"}
                                        </MenuItem>
                                    ))}
                                </CustomSelect>
                            </Box>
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
                </Paper>

                {/* Stats Cards - Matching the image styling */}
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

                {/* Tickets Reports Table */}
                <Paper elevation={3} className="p-6 rounded-xl bg-white">
                    {/* Title above the table */}
                    <Typography variant="h6" className="font-bold text-gray-900 mb-4 text-lg">
                        Detailed Report
                    </Typography>

                    <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <Box className="w-full md:w-1/2">
                            <CustomTextField
                                placeholder="Search By Movie Name or Date..."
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
                        data={currentTickets}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredTickets.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}

                    />

                    {/* Show message when no tickets found */}
                    {filteredTickets.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-lg">
                                No tickets found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </ClientAppLayout>
    );
}