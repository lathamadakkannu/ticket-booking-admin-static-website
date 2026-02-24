"use client";

import { fontSizes, colors, gradients } from '@/config/themeConfig';

import { 
  Box, Typography, Button, Stack, Divider 
} from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MovieIcon from "@mui/icons-material/Movie";                
import EventAvailableIcon from "@mui/icons-material/EventAvailable"; 
import TvIcon from "@mui/icons-material/Tv";                      
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber"; 
import LocalOfferIcon from "@mui/icons-material/LocalOffer";       
import FastfoodIcon from "@mui/icons-material/Fastfood";       
import DirectionsCarIcon  from "@mui/icons-material/DirectionsCar"; 
import PeopleIcon from "@mui/icons-material/People";              
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";    
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu"; 
import DirectionsCarFilledIcon from "@mui/icons-material/DirectionsCarFilled"; 
import PaidIcon from "@mui/icons-material/Paid";                   


export default function SideNav() {
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const scrollableRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !scrollableRef.current) return;
    
    const activeButton = scrollableRef.current.querySelector(
      '[data-active="true"]'
    ) as HTMLElement | null;
    
    if (activeButton) {
      activeButton.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center',
        inline: 'nearest'
      });
    }
  }, [pathname, isMounted]);

  if (!isMounted) {
    return (
      <Box
        width={290}
        bgcolor={colors.sidebarBg}
        minHeight="100vh"
        boxShadow={3}
      />
    );
  }

  const isActive = (href: string) => pathname === href;

  const getButtonStyle = (href: string) => ({
    color: colors.sidebarText,
    justifyContent: "flex-start",
    borderRadius: 2,
    fontWeight: "medium",
    fontSize: fontSizes.sidenavItem,
    p: 2,
    textTransform: "none",
    minHeight: 56,
    height: 56,     
    lineHeight: 1.5, 
    display: "flex",
    alignItems: "center",
    background: isActive(href) ? colors.sidebarActive : "transparent",
    "&:hover": {
      background: colors.sidebarHover,
    },
  });

  return (
    <Box
      sx={{
        width: 290,
        bgcolor: colors.sidebarBg,
        color: colors.sidebarText,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        boxShadow: 3,
        overflow: "hidden",
      }}
    >
      {/* Fixed Header Section */}
      <Box
        sx={{
          p: 3,
          flexShrink: 0,
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" mt={2} mb={1}>
          🎬 CineAdmin
        </Typography>
        <Typography variant="caption" textAlign="center" mb={2} color={colors.sidebarMuted}>
          Theatre Management
        </Typography>
        <Divider sx={{ mb: 3, borderColor: colors.divider }} />

        <Box bgcolor={colors.sidebarHighlight} borderRadius={2} p={2} mb={2} textAlign="center">
          <Typography variant="subtitle2" color="white" fontWeight="bold">
            Phoenix Theatre
          </Typography>
          <Typography variant="caption" color={colors.sidebarMuted}>
            Downtown Mumbai
          </Typography>
        </Box>
      </Box>

      {/* Scrollable Navigation Area */}
      <Box
        ref={scrollableRef}
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          px: 3,
          pb: 3,
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: colors.sidebarScrollTrack,
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: colors.sidebarScrollThumb,
            borderRadius: '4px',
            '&:hover': {
              background: colors.sidebarScrollHover,
            },
          },
        }}
      >
        {/* Dashboard */}
        <Button 
          component={Link} 
          href="/" 
          data-active={isActive("/") ? "true" : "false"}
          startIcon={<DashboardIcon />} 
          variant="text" 
          sx={getButtonStyle("/")}
        >
          Dashboard
        </Button>

        {/* Movie Operations */}
        <Typography variant="overline" mb={1} mt={2} color={colors.sidebarMuted} display="block">
          Movie Operations
        </Typography>
        <Stack spacing={0.5} mb={2}>
          <Button 
            component={Link} 
            href="/MoviesList" 
            data-active={isActive("/MoviesList") ? "true" : "false"}
            startIcon={<MovieIcon />} 
            variant="text" 
            sx={getButtonStyle("/MoviesList")}
          >
            Movies
          </Button>
          <Button 
            component={Link} 
            href="/ShowScheduling" 
            data-active={isActive("/ShowScheduling") ? "true" : "false"}
            startIcon={<EventAvailableIcon />} 
            variant="text" 
            sx={getButtonStyle("/ShowScheduling")}
          >
            Show Scheduling
          </Button>
          <Button 
            component={Link} 
            href="/ScreenTimings" 
            data-active={isActive("/ScreenTimings") ? "true" : "false"}
            startIcon={<TvIcon />} 
            variant="text" 
            sx={getButtonStyle("/ScreenTimings")}
          >
            ScreenTimings
          </Button>
          <Button 
            component={Link} 
            href="/TicketManagement" 
            data-active={isActive("/TicketManagement") ? "true" : "false"}
            startIcon={<ConfirmationNumberIcon />} 
            variant="text" 
            sx={getButtonStyle("/TicketManagement")}
          >
            Ticket Management
          </Button>
          <Button 
            component={Link} 
            href="/TicketPricing" 
            data-active={isActive("/TicketPricing") ? "true" : "false"}
            startIcon={<LocalOfferIcon />} 
            variant="text" 
            sx={getButtonStyle("/TicketPricing")}
          >
            Ticket Pricing
          </Button>
        </Stack>

        {/* Canteen & Parking */}
        <Typography variant="overline" mb={1} mt={2} color={colors.sidebarMuted} display="block">
          Canteen & Parking
        </Typography>
        <Stack spacing={0.5} mb={2}>
          <Button 
            component={Link} 
            href="/CanteenItems" 
            data-active={isActive("/CanteenItems") ? "true" : "false"}
            startIcon={<FastfoodIcon />} 
            variant="text" 
            sx={getButtonStyle("/CanteenItems")}
          >
            Canteen Items
          </Button>
          <Button 
            component={Link} 
            href="/Parking" 
            data-active={isActive("/Parking") ? "true" : "false"}
            startIcon={<DirectionsCarIcon />} 
            variant="text" 
            sx={getButtonStyle("/Parking")}
          >
            Parking
          </Button>
        </Stack>

        {/* Staff Management */}
        <Typography variant="overline" mb={1} mt={2} color={colors.sidebarMuted} display="block">
          Staff
        </Typography>
        <Stack spacing={0.5}>
          <Button 
            component={Link} 
            href="/StaffManagement" 
            data-active={isActive("/StaffManagement") ? "true" : "false"}
            startIcon={<PeopleIcon />} 
            variant="text" 
            sx={getButtonStyle("/StaffManagement")}
          >
            Staff Management
          </Button>
        </Stack>

        {/* Reports */}
        <Typography variant="overline" mb={1} mt={2} color={colors.sidebarMuted} display="block">
          Reports
        </Typography>
        <Stack spacing={0.5} mb={2}>
          <Button 
            component={Link} 
            href="/TicketsReports" 
            data-active={isActive("/TicketsReports") ? "true" : "false"}
            startIcon={<ReceiptLongIcon />} 
            variant="text" 
            sx={getButtonStyle("/TicketsReports")}
          >
            Ticket Reports
          </Button>
          <Button 
            component={Link} 
            href="/CanteenReports" 
            data-active={isActive("/CanteenReports") ? "true" : "false"}
            startIcon={<RestaurantMenuIcon />} 
            variant="text" 
            sx={getButtonStyle("/CanteenReports")}
          >
            Canteen Reports
          </Button>
          <Button 
            component={Link} 
            href="/ParkingReports" 
            data-active={isActive("/ParkingReports") ? "true" : "false"}
            startIcon={<DirectionsCarFilledIcon />} 
            variant="text" 
            sx={getButtonStyle("/ParkingReports")}
          >
            Parking Reports
          </Button>
          <Button 
            component={Link} 
            href="/EmployeeSalary" 
            data-active={isActive("/EmployeeSalary") ? "true" : "false"}
            startIcon={<PaidIcon />} 
            variant="text" 
            sx={getButtonStyle("/EmployeeSalary")}
          >
            Employee Salary
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
