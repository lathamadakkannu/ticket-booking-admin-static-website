"use client";

import React, { useState } from "react";
import { Box, Typography, Paper, Avatar, IconButton, Chip, MenuItem } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CustomButton from "@/components/CustomButton/CustomButton";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CommonTable, { Column } from "@/components/CommonTable/CommonTable";
import CommonForm from "@/components/CommonForm/CommonForm";
import { FormField } from "@/components/CommonForm/types";

export default function StaffManagement() {

    const stats = [
        { value: "47", label: "ACTIVE STAFF" },
        { value: "3", label: "ON LEAVE" },
        { value: "4", label: "DEPARTMENTS" },
    ];

    const initialStaff = [
        {
            id: 1,
            employeeId: "EMP001",
            name: "Amit Sharma",
            department: "Ticketing",
            role: "Manager",
            contact: "+91 98765 43210",
            status: "Active"
        },
        {
            id: 2,
            employeeId: "EMP002",
            name: "Priya Patel",
            department: "Canteen",
            role: "Supervisor",
            contact: "+91 98765 43211",
            status: "Active"
        },
        {
            id: 3,
            employeeId: "EMP003",
            name: "Rahul Verma",
            department: "Ticketing",
            role: "Counter Staff",
            contact: "+91 98765 43212",
            status: "Active"
        },
        {
            id: 4,
            employeeId: "EMP004",
            name: "Sneha Reddy",
            department: "Parking",
            role: "Supervisor",
            contact: "+91 98765 43213",
            status: "Active"
        },
        {
            id: 5,
            employeeId: "EMP005",
            name: "Karan Singh",
            department: "Maintenance",
            role: "Technician",
            contact: "+91 98765 43214",
            status: "On Leave"
        },
    ];

    const [staff, setStaff] = useState(initialStaff);
    const [searchText, setSearchText] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [open, setOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingStaff, setEditingStaff] = useState<typeof initialStaff[0] | null>(null);

    const itemsPerPage = 5;

    const departments = ["all", ...new Set(staff.map(emp => emp.department))];
    const statuses = ["all", ...new Set(staff.map(emp => emp.status))];

    const handleView = (id: number) => {
        console.log("View staff with id:", id);
    };

    const handleEdit = (id: number) => {
        const staffToEdit = staff.find(emp => emp.id === id);
        if (staffToEdit) {
            setEditingStaff(staffToEdit);
            setIsEditing(true);
            setOpen(true);
        }
    };

    const handleDelete = (id: number) => {
        if (editingStaff?.id === id) {
            setIsEditing(false);
            setEditingStaff(null);
        }

        setStaff(prev => prev.filter(emp => emp.id !== id));

        const remainingStaff = staff.filter(emp => emp.id !== id);
        const filteredRemainingStaff = remainingStaff.filter(emp => {
            const matchesSearch = searchText === "" ||
                emp.name.toLowerCase().includes(searchText.toLowerCase()) ||
                emp.role.toLowerCase().includes(searchText.toLowerCase()) ||
                emp.department.toLowerCase().includes(searchText.toLowerCase()) ||
                emp.employeeId.toLowerCase().includes(searchText.toLowerCase());

            const matchesDepartment = departmentFilter === "all" || emp.department === departmentFilter;
            const matchesStatus = statusFilter === "all" || emp.status === statusFilter;

            return matchesSearch && matchesDepartment && matchesStatus;
        });

        const newTotalPages = Math.ceil(filteredRemainingStaff.length / itemsPerPage);
        if (currentPage > newTotalPages) {
            setCurrentPage(newTotalPages > 0 ? newTotalPages : 1);
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleDepartmentChange = (e: any) => {
        setDepartmentFilter(e.target.value);
        setCurrentPage(1);
    };

    const handleStatusChange = (e: any) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1);
    };

    // Filter staff based on search, department, and status
    const filteredStaff = staff.filter(emp => {
        const matchesSearch = searchText === "" ||
            emp.name.toLowerCase().includes(searchText.toLowerCase()) ||
            emp.role.toLowerCase().includes(searchText.toLowerCase()) ||
            emp.department.toLowerCase().includes(searchText.toLowerCase()) ||
            emp.employeeId.toLowerCase().includes(searchText.toLowerCase());

        const matchesDepartment = departmentFilter === "all" || emp.department === departmentFilter;
        const matchesStatus = statusFilter === "all" || emp.status === statusFilter;

        return matchesSearch && matchesDepartment && matchesStatus;
    });

    // Get current page staff
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentStaff = filteredStaff.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Add new staff function
    const handleAddNewStaff = () => {
        setOpen(true);
        setIsEditing(false);
        setEditingStaff(null);
    };

    const columns: Column<typeof initialStaff[0]>[] = [
        {
            id: "employeeId",
            label: "EMPLOYEE ID",
            align: "left",
            render: (value) => (
                <Typography
                    className="font-medium text-sm"
                    style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        padding: '0 4px'
                    }}
                >
                    {value}
                </Typography>
            ),
        },
        {
            id: "name",
            label: "NAME",
            align: "left",
            render: (value) => (
                <Typography
                    className="font-medium text-sm"
                    style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        padding: '0 4px'
                    }}
                >
                    {value}
                </Typography>
            ),
        },
        {
            id: "department",
            label: "DEPARTMENT",
            align: "left",
            render: (value) => (
                <Chip
                    label={value}
                    size="small"
                    className="text-blue-700 bg-blue-50 text-xs font-medium"
                    style={{ margin: '0 4px' }}
                />
            ),
        },
        {
            id: "role",
            label: "ROLE",
            align: "left",
            render: (value) => (
                <Typography
                    className="text-sm"
                    style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        padding: '0 4px'
                    }}
                >
                    {value}
                </Typography>
            ),
        },
        {
            id: "contact",
            label: "CONTACT",
            align: "left",
            render: (value) => (
                <Typography
                    className="text-sm font-medium"
                    style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        padding: '0 4px'
                    }}
                >
                    {value}
                </Typography>
            ),
        },
        {
            id: "status",
            label: "STATUS",
            align: "center",
            render: (value) => {
                const styles = {
                    Active: "text-[#00b894] bg-[rgba(0,184,148,0.1)] font-medium",
                    "On Leave": "text-[#e17055] bg-[rgba(225,112,85,0.1)] font-medium",
                };
                return (
                    <Chip
                        label={value}
                        size="small"
                        className={`text-xs font-medium ${styles[value as keyof typeof styles] || "bg-gray-100 text-gray-700"}`}
                        style={{ margin: '0 4px' }}
                    />
                );
            },
        },
    ];

    // Staff form fields configuration
    const staffFields: FormField[] = [
        {
            name: "firstName",
            label: "First Name",
            type: "text",
            required: true
        },
        {
            name: "lastName",
            label: "Last Name",
            type: "text",
            required: true
        },
        {
            name: "employeeId",
            label: "Employee ID",
            type: "text",
            required: true,
            inputProps: {
                disabled: isEditing,
            }
        },
        {
            name: "email",
            label: "Email",
            type: "email",
            required: true
        },
        {
            name: "contact",
            label: "Contact Number",
            type: "text",
            required: true,
            inputProps: {
                inputProps: {
                    pattern: "^[+]?[0-9]{10,15}$",
                    title: "Enter a valid phone number with country code"
                }
            }
        },
        {
            name: "department",
            label: "Department",
            type: "select",
            required: true,
            options: [
                { label: "Ticketing", value: "Ticketing" },
                { label: "Parking", value: "Parking" },
                { label: "Canteen", value: "Canteen" },
                { label: "Maintenance", value: "Maintenance" },
            ],
        },
        {
            name: "role",
            label: "Role",
            type: "select",
            options: [
                { label: "Manager", value: "Manager" },
                { label: "Supervisor", value: "Supervisor" },
                { label: "Counter Staff", value: "Counter Staff" },
                { label: "Technician", value: "Technician" },
                { label: "Staff", value: "Staff" },
            ],
            required: true
        },
        {
            name: "joiningDate",
            label: "Date of Joining",
            type: "date",
            required: true
        },
        {
            name: "address",
            label: "Address",
            type: "textarea"
        },
        {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            options: [
                { label: "Active", value: "Active" },
                { label: "On Leave", value: "On Leave" },
                { label: "Inactive", value: "Inactive" },
            ],
        },
    ];

    const renderActions = (row: typeof initialStaff[0]) => (
        <Box
            className="flex gap-2 justify-center"
            style={{
                minWidth: "100px",
                padding: '0 12px'
            }}
        >
            <IconButton
                onClick={() => handleView(row.id)}
                size="small"
                style={{
                    background: 'rgba(0, 184, 148, 0.1)',
                    color: '#00b894',
                    borderRadius: '6px',
                    padding: '4px',
                    minWidth: '28px',
                    height: '28px'
                }}
            >
                <VisibilityIcon fontSize="small" />
            </IconButton>
            <IconButton
                onClick={() => handleEdit(row.id)}
                size="small"
                style={{
                    background: 'rgba(9, 132, 227, 0.1)',
                    color: '#0984e3',
                    borderRadius: '6px',
                    padding: '4px',
                    minWidth: '28px',
                    height: '28px'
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
                    borderRadius: '6px',
                    padding: '4px',
                    minWidth: '28px',
                    height: '28px'
                }}
            >
                <DeleteIcon fontSize="small" />
            </IconButton>
        </Box>
    );

    return (
        <ClientAppLayout>
            <Box>
                {/* Header */}
                <Paper elevation={3} className="mb-8 p-7 rounded-xl flex items-center justify-between">
                    <Box>
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Staff Management</Typography>
                        <Typography variant="subtitle1" className="text-gray-600 text-sm mt-2">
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

                {/* Stats Cards */}
                <Box className="flex flex-wrap gap-4 mb-6">
                    {stats.map(({ value, label }, index) => {
                        const borderColors = [
                            "border-l-green-500",
                            "border-l-orange-500",
                            "border-l-blue-500",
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

                {/* Staff Management Table */}
                <Paper elevation={3} className="p-6 rounded-xl bg-white">
                    <Typography variant="h6" className="font-bold text-gray-900 mb-4 text-lg">
                        Staff Management
                    </Typography>
                    <Box className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end mb-6">
                        <Box className="md:col-span-4">
                            <CustomTextField
                                placeholder="Search staff..."
                                value={searchText}
                                onChange={handleSearchChange}
                            />
                        </Box>

                        <Box className="md:col-span-3">
                            <CustomSelect
                                value={departmentFilter}
                                onChange={handleDepartmentChange}
                            >
                                <MenuItem value="all">All Departments</MenuItem>
                                {departments.filter(dept => dept !== "all").map((department, index) => (
                                    <MenuItem key={index} value={department}>{department}</MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        <Box className="md:col-span-3">
                            <CustomSelect
                                value={statusFilter}
                                onChange={handleStatusChange}
                            >
                                <MenuItem value="all">All Status</MenuItem>
                                {statuses.filter(status => status !== "all").map((status, index) => (
                                    <MenuItem key={index} value={status}>{status}</MenuItem>
                                ))}
                            </CustomSelect>
                        </Box>

                        <Box className="md:col-span-2">
                            <CustomButton
                                color="primary"
                                variant="contained"
                                onClick={handleAddNewStaff}
                                className="rounded-lg px-4 py-3 w-full flex items-center justify-center gap-2"
                            >
                                <Typography className="text-sm font-medium">Add New Staff</Typography>
                            </CustomButton>
                        </Box>
                    </Box>

                    {/* CommonForm Component for Add/Edit */}
                    <CommonForm
                        open={open}
                        title={isEditing ? "Edit Staff Member" : "Add New Staff Member"}
                        fields={staffFields}
                        initialValues={isEditing && editingStaff ? {
                            // Split name into first and last
                            firstName: editingStaff.name.split(' ')[0] || "",
                            lastName: editingStaff.name.split(' ').slice(1).join(' ') || "",
                            employeeId: editingStaff.employeeId,
                            department: editingStaff.department,
                            role: editingStaff.role,
                            contact: editingStaff.contact,
                            status: editingStaff.status,
                            // Add default values for other fields
                            email: "",
                            joiningDate: new Date().toISOString().split('T')[0],
                            address: "",
                        } : {}}
                        onClose={() => {
                            setOpen(false);
                            setIsEditing(false);
                            setEditingStaff(null);
                        }}
                        onSubmit={(data) => {
                            console.log("Staff Data:", data);

                            // Combine first and last name
                            const fullName = `${data.firstName} ${data.lastName}`.trim();

                            if (isEditing && editingStaff) {
                                // Update existing staff member
                                setStaff(prev => prev.map(staff =>
                                    staff.id === editingStaff.id ? {
                                        ...staff,
                                        name: fullName,
                                        employeeId: data.employeeId || editingStaff.employeeId,
                                        department: data.department,
                                        role: data.role,
                                        contact: data.contact,
                                        status: data.status,
                                    } : staff
                                ));
                            } else {
                                // Add new staff member
                                const newId = staff.length > 0 ? Math.max(...staff.map(emp => emp.id)) + 1 : 1;
                                const newEmployeeId = data.employeeId || `EMP${String(newId).padStart(3, '0')}`;

                                const newStaff = {
                                    id: newId,
                                    employeeId: newEmployeeId,
                                    name: fullName,
                                    department: data.department,
                                    role: data.role,
                                    contact: data.contact,
                                    status: data.status || "Active"
                                };

                                setStaff(prev => [...prev, newStaff]);
                            }

                            setOpen(false);
                            setIsEditing(false);
                            setEditingStaff(null);
                        }}
                        submitButtonText={isEditing ? "Update Staff" : "Add Staff"}
                        cancelButtonText="Cancel"
                    />

                    {/* CommonTable Component with Pagination */}
                    <CommonTable
                        columns={columns}
                        data={currentStaff}
                        actions={renderActions}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredStaff.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}
                    />

                    {/* Show message when no staff found */}
                    {filteredStaff.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-lg">
                                No staff members found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </ClientAppLayout>
    );
}