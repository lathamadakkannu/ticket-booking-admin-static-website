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
import { CANTEEN_STATUS_STYLES } from "@/utils/StatusStyles/statusStyles";

// Add these imports
import CommonForm from "@/components/CommonForm/CommonForm";
import { FormField } from "@/components/CommonForm/types";

export default function CanteenItems() {
    // Stats cards
    const stats = [
        { value: "44", label: "Active Items" },
        { value: "5", label: "Out of Stock" },
        { value: "8", label: "Categories" },
    ];

    const initialItems = [
        { id: 1, name: "Butter Popcorn (Large)", category: "Popcorn", price: "280.00", tax: "5", status: "Active" },
        { id: 2, name: "Cheese Popcorn (Medium)", category: "Popcorn", price: "220.00", tax: "5", status: "Active" },
        { id: 3, name: "Coke", category: "Beverage", price: "120.00", tax: "12", status: "Inactive" },
        { id: 4, name: "Pepsi", category: "Beverage", price: "120.00", tax: "12", status: "Active" },
        { id: 5, name: "Nachos with Cheese", category: "Snacks", price: "250.00", tax: "5", status: "Active" },
        { id: 6, name: "Hot Dog", category: "Snacks", price: "180.00", tax: "5", status: "Out of Stock" },
        { id: 7, name: "French Fries", category: "Snacks", price: "150.00", tax: "5", status: "Active" },
        { id: 8, name: "Mineral Water", category: "Beverage", price: "50.00", tax: "12", status: "Active" },
        { id: 9, name: "Coffee", category: "Beverage", price: "80.00", tax: "12", status: "Inactive" },
        { id: 10, name: "Chocolate Brownie", category: "Dessert", price: "120.00", tax: "5", status: "Active" },
        { id: 11, name: "Ice Cream", category: "Dessert", price: "100.00", tax: "5", status: "Out of Stock" },
        { id: 12, name: "Sandwich", category: "Snacks", price: "200.00", tax: "5", status: "Active" },
    ];

    const [items, setItems] = useState(initialItems);
    const [searchText, setSearchText] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Add these state variables for the form
    const [openForm, setOpenForm] = useState(false);
    const [editingItem, setEditingItem] = useState<typeof initialItems[0] | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    const categories = ["all", ...new Set(items.map(item => item.category))];

    const canteenItemFields: FormField[] = [
        {
            name: "name",
            label: "Item Name",
            type: "text",
            required: true,
        },
        {
            name: "category",
            label: "Category",
            type: "select",
            required: true,
            options: [
                { label: "Popcorn", value: "Popcorn" },
                { label: "Beverage", value: "Beverage" },
                { label: "Snacks", value: "Snacks" },
                { label: "Dessert", value: "Dessert" },
            ],
        },
        {
            name: "price",
            label: "Price (₹)",
            type: "number",
            required: true,
            inputProps: { min: 0, step: 0.01 },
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
                { label: "Out of Stock", value: "Out of Stock" },
            ],
        },
    ];

    const handleEdit = (id: number) => {
        const itemToEdit = items.find(item => item.id === id);
        if (itemToEdit) {
            setEditingItem(itemToEdit);
            setIsEditing(true);
            setOpenForm(true);
        }
    };

    const handleDelete = (id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
        if (editingItem?.id === id) {
            setOpenForm(false);
            setIsEditing(false);
            setEditingItem(null);
        }

        const remainingItems = items.filter(item => item.id !== id);
        const filteredRemainingItems = remainingItems.filter(item => {
            const matchesSearch = searchText === "" ||
                item.name.toLowerCase().includes(searchText.toLowerCase()) ||
                item.category.toLowerCase().includes(searchText.toLowerCase());

            const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;

            return matchesSearch && matchesCategory;
        });

        const newTotalPages = Math.ceil(filteredRemainingItems.length / itemsPerPage);
        if (currentPage > newTotalPages) {
            setCurrentPage(newTotalPages > 0 ? newTotalPages : 1);
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        setCurrentPage(1);
    };

    const handleCategoryChange = (e: any) => {
        setCategoryFilter(e.target.value);
        setCurrentPage(1);
    };

    // Filter items based on search and category
    const filteredItems = items.filter(item => {
        const matchesSearch = searchText === "" ||
            item.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.category.toLowerCase().includes(searchText.toLowerCase());

        const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    // Get current page items
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    // Table columns configuration
    const columns: Column<typeof initialItems[0]>[] = [
        {
            id: "name",
            label: "ITEM NAME",
            align: "left",
        },
        {
            id: "category",
            label: "CATEGORY",
            align: "left",
            render: (value) => (
                <Chip
                    label={value}
                    size="small"
                    className="text-blue-700 bg-blue-50"
                />
            ),
        },
        {
            id: "price",
            label: "PRICE (₹)",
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
                    className={`${CANTEEN_STATUS_STYLES[value] || "bg-gray-100 text-gray-700 font-medium"}`}
                />
            ),
        },
    ];

    const renderActions = (row: typeof initialItems[0]) => (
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
                {/* Header */}
                <Paper elevation={3} className="mb-8 p-7 rounded-xl flex items-center justify-between">
                    <Box>
                        <Typography variant="h5" className="font-bold text-gray-900 text-3xl">Canteen Items</Typography>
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
                            "border-l-red-500",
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

                {/* Canteen Items Table */}
                <Paper elevation={3} className="p-6 rounded-xl bg-white">
                   <Typography variant="h6" className="font-bold text-gray-900 mb-4 text-lg">
                        Canteen Items
                    </Typography>

                    <Box className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end mb-6">
                        <Box className="md:col-span-3">
                            <CustomTextField
                                placeholder="Search By Item Name or Category..."
                                value={searchText}
                                onChange={handleSearchChange}
                            />
                        </Box>

                        <Box className="md:col-span-2">
                            <CustomSelect value={categoryFilter} onChange={handleCategoryChange}>
                                <MenuItem value="all">All Categories</MenuItem>
                                {categories.filter(cat => cat !== "all").map((category, index) => (
                                    <MenuItem key={index} value={category}>{category}</MenuItem>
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
                                Add New Item
                            </CustomButton>
                        </Box>
                    </Box>

                    {/* CommonForm Modal */}
                    <CommonForm
                        open={openForm}
                        title={isEditing ? "Edit Canteen Item" : "Add New Canteen Item"}
                        fields={canteenItemFields}
                        initialValues={isEditing ? {
                            name: editingItem?.name || "",
                            category: editingItem?.category || "",
                            price: editingItem?.price?.split('.')[0] || "",
                            tax: editingItem?.tax || "",
                            status: editingItem?.status || "Active"
                        } : undefined}
                        onClose={() => {
                            setOpenForm(false);
                            setIsEditing(false);
                            setEditingItem(null);
                        }}
                        onSubmit={(data) => {
                            console.log("Canteen Item Data:", data);

                            if (isEditing && editingItem) {
                                // Update existing item
                                setItems(prev => prev.map(item =>
                                    item.id === editingItem.id ? {
                                        ...item,
                                        name: data.name,
                                        category: data.category,
                                        price: `${parseFloat(data.price).toFixed(2)}`,
                                        tax: data.tax,
                                        status: data.status
                                    } : item
                                ));
                            } else {
                                // Add new item
                                const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
                                const newItem = {
                                    id: newId,
                                    name: data.name,
                                    category: data.category,
                                    price: `${parseFloat(data.price).toFixed(2)}`,
                                    tax: data.tax,
                                    status: data.status
                                };

                                setItems(prev => [...prev, newItem]);
                            }

                            setOpenForm(false);
                            setIsEditing(false);
                            setEditingItem(null);
                        }}
                        submitButtonText={isEditing ? "Update Item" : "Add Item"}
                        cancelButtonText="Cancel"
                    />

                    <CommonTable
                        columns={columns}
                        data={currentItems}
                        actions={renderActions}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        totalItems={filteredItems.length}
                        onPageChange={handlePageChange}
                        showPagination={true}
                        showItemsCount={true}
                    />

                    {filteredItems.length === 0 && (
                        <Box className="text-center py-10">
                            <Typography className="text-gray-500 text-xl">
                                No items found matching your search criteria.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </ClientAppLayout>
    );
}