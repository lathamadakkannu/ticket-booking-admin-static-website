"use client";

import React, { useState } from "react";
import { Box, Typography, Paper, Avatar, MenuItem, Chip } from "@mui/material";

import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CustomButton from "@/components/CustomButton/CustomButton";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CommonTable, { Column } from "@/components/CommonTable/CommonTable";
import { EMPLOYEE_SALARY_STYLES } from "@/utils/StatusStyles/statusStyles";

export default function EmployeeSalary() {
    // Stats cards - Updated to match the Employee Salary image
    const stats = [
        { value: "47", label: "TOTAL EMPLOYEES" },
        { value: "₹18.4L", label: "TOTAL SALARY" },
        { value: "₹39,149", label: "AVERAGE SALARY" },
        { value: "₹0", label: "PENDING PAYMENTS" },
    ];

    // Updated employee salary data to match the image format
    const initialEmployees = [
        { id: 1, employeeId: "1", employeeName: "Amit Sharma", department: "Ticketing", role: "Manager", basicSalary: "45,000.00", allowances: "8,000.00", deductions: "3,200.00", netSalary: "49,800.00", status: "Paid" },
        { id: 2, employeeId: "2", employeeName: "Priya Patel", department: "Canteen", role: "Supervisor", basicSalary: "35,000.00", allowances: "5,000.00", deductions: "2,400.00", netSalary: "37,600.00", status: "Paid" },
        { id: 3, employeeId: "3", employeeName: "Rahul Verma", department: "Ticketing", role: "Counter Staff", basicSalary: "22,000.00", allowances: "3,000.00", deductions: "1,500.00", netSalary: "23,500.00", status: "Paid" },
        { id: 4, employeeId: "4", employeeName: "Sunita Reddy", department: "Parking", role: "Manager", basicSalary: "42,000.00", allowances: "7,500.00", deductions: "3,000.00", netSalary: "46,500.00", status: "Paid" },
        { id: 5, employeeId: "5", employeeName: "Vikram Singh", department: "Management", role: "Accountant", basicSalary: "38,000.00", allowances: "6,000.00", deductions: "2,800.00", netSalary: "41,200.00", status: "Not Paid" },
    ];

    const [employees, setEmployees] = useState(initialEmployees);
    const [searchText, setSearchText] = useState("");
    const [month, setMonth] = useState("All Months");
    const [department, setDepartment] = useState("All Departments");
    const [employeeType, setEmployeeType] = useState("All Types");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Get unique values for filters
    const months = ["All Months", "November 2025", "October 2025", "September 2025", "August 2025"];
    const departments = ["All Departments", "Ticketing", "Canteen", "Parking", "Management", "Security", "Cleaning"];
    const employeeTypes = ["All Types", "Full-time", "Part-time", "Contract"];

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleMonthChange = (e: any) => {
        setMonth(e.target.value);
        setCurrentPage(1);
    };

    const handleDepartmentChange = (e: any) => {
        setDepartment(e.target.value);
        setCurrentPage(1);
    };

    const handleEmployeeTypeChange = (e: any) => {
        setEmployeeType(e.target.value);
        setCurrentPage(1);
    };

    // Filter employees based on all filters
    const filteredEmployees = employees.filter(employee => {
        const matchesSearch = searchText === "" ||
            employee.employeeName.toLowerCase().includes(searchText.toLowerCase()) ||
            employee.employeeId.toLowerCase().includes(searchText.toLowerCase()) ||
            employee.department.toLowerCase().includes(searchText.toLowerCase());

        const matchesDepartment = department === "All Departments" || employee.department === department;

        // Note: Employee type filter would need actual data to work properly
        // For now, it returns true for "All Types"
        const matchesEmployeeType = employeeType === "All Types" || true;

        return matchesSearch && matchesDepartment && matchesEmployeeType;
    });

    // Get current page items
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentEmployees = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Table columns configuration - Matching Employee Salary table exactly from image
    const columns: Column<typeof initialEmployees[0]>[] = [
        {
            id: "employeeId",
            label: "ID",
            align: "left",
            render: (value) => (
                <Typography className="font-medium text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "employeeName",
            label: "NAME",
            align: "left",
            render: (value) => (
                <Typography className="font-medium text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "department",
            label: "DEPARTMENT",
            align: "left",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "role",
            label: "ROLE",
            align: "left",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "basicSalary",
            label: "BASIC SALARY (₹)",
            align: "right",
            render: (value) => (
                <Typography className="font-medium text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "allowances",
            label: "ALLOWANCES (₹)",
            align: "right",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "deductions",
            label: "DEDUCTIONS (₹)",
            align: "right",
            render: (value) => (
                <Typography className="text-gray-700">
                    {value}
                </Typography>
            ),
        },
        {
            id: "netSalary",
            label: "NET SALARY (₹)",
            align: "right",
            render: (value) => (
                <Typography className="font-bold text-gray-900">
                    {value}
                </Typography>
            ),
        },
        {
            id: "status",
            label: "STATUS",
            align: "center",
            render: (value) => (
                <Chip
                    label={value}
                    size="small"
                    className={`${EMPLOYEE_SALARY_STYLES[value] || "bg-gray-100 text-gray-700 font-medium"}`}
                />
            ),
        },
    ];

    return (
        <ClientAppLayout>
            <Box>
                {/* Header */}
                <Paper elevation={3} className="mb-8 p-7 rounded-xl flex items-center justify-between">
                    <Box>
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Employee Salary Reports</Typography>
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

                <Paper elevation={3} className="mb-6 p-6 rounded-xl bg-white">
                    <Typography variant="h6" className="font-bold text-gray-900 mb-6 text-lg">
                        Filter Reports
                    </Typography>

                    <Box className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Month</Typography>
                            <CustomSelect value={month} onChange={handleMonthChange}>
                                {months.map((monthItem, index) => (
                                    <MenuItem key={index} value={monthItem}>
                                        {monthItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Department</Typography>
                            <CustomSelect value={department} onChange={handleDepartmentChange}>
                                {departments.map((deptItem, index) => (
                                    <MenuItem key={index} value={deptItem}>
                                        {deptItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        {/* Employee Type Dropdown */}
                        <Box>
                            <Typography className="text-sm text-gray-600 mb-2">Employee Type</Typography>
                            <CustomSelect value={employeeType} onChange={handleEmployeeTypeChange}>
                                {employeeTypes.map((typeItem, index) => (
                                    <MenuItem key={index} value={typeItem}>
                                        {typeItem}
                                    </MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>
                    </Box>

                    <Box className=" mt-6">
                        <CustomButton
                            color="primary"
                            size="small"
                            className="rounded-lg px-6 py-3 items-center gap-2"
                        >
                            Generate Report
                        </CustomButton>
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
                        Salary Breakdown - {month}
                    </Typography>

                    <Box className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <Box className="w-full md:w-1/2">
                            <CustomTextField
                                placeholder="Search By Employee Name, ID or Department..."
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

                    <CommonTable
                        columns={columns}
                        data={currentEmployees}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredEmployees.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}
                    />

                    {filteredEmployees.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-lg">
                                No employees found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </ClientAppLayout>
    );
}