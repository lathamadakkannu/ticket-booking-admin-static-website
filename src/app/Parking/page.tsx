"use client";

import React, { useState } from "react";
import { Box, Typography, Paper, Avatar, IconButton, Chip, MenuItem } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CustomButton from "@/components/CustomButton/CustomButton";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CommonTable, { Column } from "@/components/CommonTable/CommonTable";
import { PARKING_STATUS_STYLES } from "@/utils/StatusStyles/statusStyles";
import CommonForm from "@/components/CommonForm/CommonForm";
import { FormField } from "@/components/CommonForm/types";

export default function Parking() {
    const stats = [
        { value: "87", label: "Available Spots" },
        { value: "213", label: "Occupied Spots" },
        { value: "₹6,400", label: "Today's Revenue" },
    ];

    const initialRates = [
        {
            id: 1,
            vehicleType: "2-Wheeler",
            hourlyRate: "20/hour",
            dailyMax: "100.00",
            tax: "18",
            status: "Active"
        },
        {
            id: 2,
            vehicleType: "4-Wheeler (Sedan/Hatchback)",
            hourlyRate: "40/hour",
            dailyMax: "200.00",
            tax: "18",
            status: "Active"
        },
        {
            id: 3,
            vehicleType: "4-Wheeler (SUV/MUV)",
            hourlyRate: "50/hour",
            dailyMax: "250.00",
            tax: "18",
            status: "Active"
        },
    ];

    // Today's Parking Activity Data - From second image
    const initialActivity = [
        {
            id: 1,
            tokenNo: "#P2547",
            vehicleNumber: "MH 02 CK 5678",
            vehicleType: "4-Wheeler (Sedan)",
            entryTime: "10:30 AM",
            duration: "3 hrs 15 min",
            amount: "160.00",
            status: "Occupied"
        },
        {
            id: 2,
            tokenNo: "#P2548",
            vehicleNumber: "MH 01 AB 1234",
            vehicleType: "2-Wheeler",
            entryTime: "11:00 AM",
            duration: "2 hrs 45 min",
            amount: "60.00",
            status: "Occupied"
        },
        {
            id: 3,
            tokenNo: "#P2549",
            vehicleNumber: "MH 04 XY 9999",
            vehicleType: "4-Wheeler (SUV)",
            entryTime: "12:00 PM",
            duration: "1 hr 45 min",
            amount: "100.00",
            status: "Occupied"
        },
    ];

    const [rates, setRates] = useState(initialRates);
    const [activity, setActivity] = useState(initialActivity);
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [openForm, setOpenForm] = useState(false);

    const parkingRateFields: FormField[] = [
        {
            name: "vehicleType",
            label: "Vehicle Type",
            type: "select",
            required: true,
            options: [
                { label: "2-Wheeler", value: "2-Wheeler" },
                { label: "4-Wheeler (Sedan/Hatchback)", value: "4-Wheeler (Sedan/Hatchback)" },
                { label: "4-Wheeler (SUV/MUV)", value: "4-Wheeler (SUV/MUV)" },
            ],
        },
        {
            name: "hourlyRate",
            label: "Hourly Rate (₹)",
            type: "number",
            required: true,
            inputProps: { min: 0, step: 1 },
        },
        {
            name: "dailyMax",
            label: "Daily Maximum (₹)",
            type: "number",
            required: true,
            inputProps: { min: 0, step: 1 },
        },
        {
            name: "tax",
            label: "Tax Percentage (%)",
            type: "number",
            required: true,
            inputProps: { min: 0, max: 100, step: 0.1 },
        },
        {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ],
        },
    ];

    const statuses = ["all", ...new Set(rates.map(rate => rate.status))];

    const handleDelete = (id: number) => {
        setRates(prev => prev.filter(rate => rate.id !== id));
        const remainingRates = rates.filter(rate => rate.id !== id);
        const filteredRemainingRates = remainingRates.filter(rate => {
            const matchesSearch = searchText === "" ||
                rate.vehicleType.toLowerCase().includes(searchText.toLowerCase());

            const matchesStatus = statusFilter === "all" || rate.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

        const newTotalPages = Math.ceil(filteredRemainingRates.length / itemsPerPage);
        if (currentPage > newTotalPages) {
            setCurrentPage(newTotalPages > 0 ? newTotalPages : 1);
        }
    };

    const [editingRate, setEditingRate] = useState<typeof initialRates[0] | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    const handleEdit = (id: number) => {
        const rateToEdit = rates.find(rate => rate.id === id);
        if (rateToEdit) {
            setEditingRate(rateToEdit);
            setIsEditing(true);
            setOpenForm(true);
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleStatusChange = (e: any) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1); 
    };

    const filteredRates = rates.filter(rate => {
        const matchesSearch = searchText === "" ||
            rate.vehicleType.toLowerCase().includes(searchText.toLowerCase());

        const matchesStatus = statusFilter === "all" || rate.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Get current page rates
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentRates = filteredRates.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };



    // Table columns configuration for Parking Rates
    const columns: Column<typeof initialRates[0]>[] = [
        {
            id: "vehicleType",
            label: "VEHICLE TYPE",
            align: "left",
        },
        {
            id: "hourlyRate",
            label: "HOURLY RATE (₹)",
            align: "center",
        },
        {
            id: "dailyMax",
            label: "DAILY MAX (₹)",
            align: "right",
        },
        {
            id: "tax",
            label: "TAX (%)",
            align: "center",
        },
        {
            id: "status",
            label: "STATUS",
            align: "center",
            render: (value) => (
                <Chip
                    label={value}
                    size="small"
                    className={`${PARKING_STATUS_STYLES[value] || "bg-gray-100 text-gray-700 font-medium"}`}
                />
            ),
        },
    ];

    // Table columns configuration for Today's Activity
    const activityColumns: Column<typeof initialActivity[0]>[] = [
        {
            id: "tokenNo",
            label: "TOKEN NO.",
            align: "left",
        },
        {
            id: "vehicleNumber",
            label: "VEHICLE NUMBER",
            align: "left",
        },
        {
            id: "vehicleType",
            label: "VEHICLE TYPE",
            align: "left",
        },
        {
            id: "entryTime",
            label: "ENTRY TIME",
            align: "center",
        },
        {
            id: "duration",
            label: "DURATION",
            align: "center",
        },
        {
            id: "amount",
            label: "AMOUNT (₹)",
            align: "right",
        },
        {
            id: "status",
            label: "STATUS",
            align: "center",
            render: (value) => (
                <Chip
                    label={value}
                    size="small"
                    className={`${PARKING_STATUS_STYLES[value] || "bg-gray-100 text-gray-700 font-medium"}`}

                />
            ),
        },
    ];

    const renderActions = (row: typeof initialRates[0]) => (
        <Box className="flex gap-2 justify-center">
            <IconButton
                onClick={() => handleEdit(row.id)}
                size="small"
                style={{
                    background: 'rgba(9, 132, 227, 0.1)',
                    color: '#0984e3',
                    borderRadius: '8px',
                }}
            >
                <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
                onClick={() => handleDelete(row.id)}
                size="small"
                style={{
                    background: 'rgba(214, 48, 49, 0.1)',
                    color: '#d63031',
                    borderRadius: '8px',
                }}
            >
                <DeleteIcon fontSize="small" />
            </IconButton>
        </Box>
    );

    return (
        <ClientAppLayout>
            <Box>
                {/* Header - Updated for parking */}
                <Paper elevation={3} className="mb-8 p-7 rounded-xl flex items-center justify-between">
                    <Box>
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Parking Management</Typography>
                        <Typography variant="subtitle1" className="text-gray-600 text-base mt-2">
                            Monday, November 17, 2025 | Phoenix Theatre
                        </Typography>
                    </Box>
                    <Box className="flex items-center gap-4">
                        <Avatar
                            className="font-bold"
                            style={{
                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            }}
                        >
                            <Typography className="p-3 font-bold">RA</Typography>
                        </Avatar>
                        <Box>
                            <Typography className="font-bold text-base">Rajesh Kumar</Typography>
                            <Typography className="text-gray-600 text-xs">Theatre Admin</Typography>
                        </Box>
                    </Box>
                </Paper>

                {/* Stats Cards - Updated for parking */}
                <Box className="flex flex-wrap gap-4 mb-6">
                    {stats.map(({ value, label }, index) => {
                        const borderColors = [
                            "border-l-green-500",
                            "border-l-blue-500",
                            "border-l-purple-500",
                        ];

                        const borderColor = borderColors[index % borderColors.length];

                        return (
                            <Paper
                                key={index}
                                elevation={3}
                                className={`p-7 rounded-xl w-full md:w-[calc(33.333%-0.67rem)] transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl border-l-4 ${borderColor}`}
                            >
                                <Typography variant="body1" className="text-sm text-[#666] ">{label}</Typography>
                                <Typography className="text-xl font-bold text-3xl mt-4">{value}</Typography>
                            </Paper>
                        );
                    })}
                </Box>

                {/* Parking Rates Configuration Section */}
                <Paper elevation={3} className="p-6 rounded-xl bg-white mb-6">
                    <Box className="flex justify-between items-center mb-6">
                        <Typography variant="h6" className="font-bold text-gray-900">
                            Parking Rates Configuration
                        </Typography>
                    </Box>

                    <Box className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end mb-6">
                        <Box className="md:col-span-3">
                            <CustomTextField
                                placeholder="Search By Vehicle Type..."
                                value={searchText}
                                onChange={handleSearchChange}
                            />
                        </Box>

                        <Box className="md:col-span-2">
                            <CustomSelect value={statusFilter} onChange={handleStatusChange}>
                                <MenuItem value="all">All Status</MenuItem>
                                {statuses.filter(status => status !== "all").map((status, index) => (
                                    <MenuItem key={index} value={status}>{status}</MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        <Box className="md:col-span-1 text-right">
                            <CustomButton
                                color="primary"
                                size="small"
                                className="rounded-lg px-6 py-3 items-center gap-2"
                                onClick={() => setOpenForm(true)}
                            >
                                Add New Rate
                            </CustomButton>
                        </Box>
                    </Box>


                    <CommonForm
                        open={openForm}
                        title={isEditing ? "Edit Parking Rate" : "Add New Parking Rate"}
                        fields={parkingRateFields}
                        initialValues={isEditing ? {
                            vehicleType: editingRate?.vehicleType || "",
                            hourlyRate: editingRate?.hourlyRate?.split('/')[0] || "",
                            dailyMax: editingRate?.dailyMax?.split('.')[0] || "",
                            tax: editingRate?.tax || "",
                            status: editingRate?.status || "Active"
                        } : undefined}
                        onClose={() => {
                            setOpenForm(false);
                            setIsEditing(false);
                            setEditingRate(null);
                        }}
                        onSubmit={(data) => {
                            console.log("Parking Rate Data:", data);

                            if (isEditing && editingRate) {
                                // Update existing rate
                                setRates(prev => prev.map(rate =>
                                    rate.id === editingRate.id ? {
                                        ...rate,
                                        vehicleType: data.vehicleType,
                                        hourlyRate: `${data.hourlyRate}/hour`,
                                        dailyMax: `${data.dailyMax}.00`,
                                        tax: data.tax,
                                        status: data.status
                                    } : rate
                                ));
                            } else {
                                // Add new rate
                                const newId = rates.length > 0 ? Math.max(...rates.map(rate => rate.id)) + 1 : 1;
                                const newRate = {
                                    id: newId,
                                    vehicleType: data.vehicleType,
                                    hourlyRate: `${data.hourlyRate}/hour`,
                                    dailyMax: `${data.dailyMax}.00`,
                                    tax: data.tax,
                                    status: data.status
                                };

                                setRates(prev => [...prev, newRate]);
                            }

                            setOpenForm(false);
                            setIsEditing(false);
                            setEditingRate(null);
                        }}
                        submitButtonText={isEditing ? "Update Rate" : "Add Rate"}
                        cancelButtonText="Cancel"
                    />
                    {/* Parking Rates Table */}
                    <CommonTable
                        columns={columns}
                        data={currentRates}
                        actions={renderActions}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredRates.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}
                    />

                    {/* Show message when no rates found */}
                    {filteredRates.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-lg">
                                No parking rates found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>

                {/* Today's Parking Activity Section */}
                <Paper elevation={3} className="p-6 rounded-xl bg-white">
                    <Typography variant="h6" className="font-bold text-gray-900 mb-4">
                        Today's Parking Activity
                    </Typography>

                    {/* Activity Table */}
                    <CommonTable
                        columns={activityColumns}
                        data={activity}
                        showPagination={false}
                        showItemsCount={false}
                    />
                </Paper>


            </Box>
        </ClientAppLayout>
    );
}