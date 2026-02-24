"use client";
import { fontSizes, colors, gradients } from '@/config/themeConfig';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Paper,
  Chip,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import ClientAppLayout from '@/components/Layout/ClientAppLayout';
import CustomButton from '@/components/CustomButton/CustomButton';
import CustomTextField from '@/components/CustomSearchInput/CustomSearchInput';

const quickActions = [
  {
    id: 1,
    label: "Apply Same Timing to All Screens",
    icon: RestartAltIcon,
    iconColor: "#1976d2",
  },
  {
    id: 2,
    label: "Reset All to Factory Defaults",
    icon: RestartAltIcon,
    iconColor: "#d32f2f",
  },
  {
    id: 3,
    label: "Copy Timings from Another Screen",
    icon: RestartAltIcon,
    iconColor: "#388e3c",
  },
  
];

const screensData = [
  {
    id: 1,
    name: "Screen 1",
    type: "IMAX 3D",
    seats: 250,
    category: "Premium",
    timings: ["11:00 AM", "2:00 PM", "6:00 PM", "10:00 PM"],
  },
  {
    id: 2,
    name: "Screen 2",
    type: "Standard 2D",
    seats: 180,
    category: "Regular",
    timings: ["11:30 AM", "2:30 PM", "6:30 PM", "10:30 PM"],
  },
  {
    id: 3,
    name: "Screen 3",
    type: "Standard 2D",
    seats: 150,
    category: "Regular",
    timings: ["12:00 PM", "3:00 PM", "6:00 PM"],
  },
  {
    id: 4,
    name: "Screen 4",
    type: "4DX",
    seats: 120,
    category: "Premium",
    timings: ["1:00 PM", "4:30 PM", "8:00 PM", "11:00 PM"],
  },
];

const timingTemplates = [
  {
    id: 1,
    name: "4 Shows Pattern (Standard)",
    timings: ["11:00 AM", "2:00 PM", "6:00 PM", "10:00 PM"],
    isSelected: false,
  },
  {
    id: 2,
    name: "5 Shows Pattern (High Demand)",
    timings: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:30 PM"],
    isSelected: false,
  },
  {
    id: 3,
    name: "3 Shows Pattern (Weekend)",
    timings: ["12:00 PM", "5:00 PM", "9:00 PM"],
    isSelected: false,
  },
  {
    id: 4,
    name: "6 Shows Pattern (Blockbuster)",
    timings: ["9:30 AM", "12:30 PM", "3:30 PM", "6:30 PM", "9:30 PM", "12:30 AM"],
    isSelected: false,
  },
];

const ScreenTimings = () => {
  return (
    <ClientAppLayout>
      <Box className="grid gap-y-5">

        {/* HEADER SECTION */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          className="bg-white px-6 py-4 rounded-xl mb-6"
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <IconButton className="bg-gray-200 rounded-lg text-black hover:bg-gray-300">
              <KeyboardBackspaceIcon />
            </IconButton>
            <Typography className="font-bold text-gray-900 text-2xl">
              Configure Screen Timings
            </Typography>
          </Stack>

          <CustomButton
            className="bg-[#667eea] text-white capitalize px-6 py-2"
            sx={{ fontWeight: "bold", fontSize: fontSizes.tableHeaderBold }}
            size="small"
            variant="contained"
          >
            Save All Changes
          </CustomButton>
        </Stack>

        {/* ABOUT SECTION */}
        <Paper className="p-5 rounded-xl">
          <Typography className="font-bold text-md" variant="body1">
            About Screen Timing Configuration
          </Typography>
          <Typography variant="body2" className="mt-2 text-sm">
            Define default show timings for each screen. These timings serve as
            templates when scheduling shows. For blockbuster movies or high
            demand, you can add additional shows beyond these defaults. Changes
            will apply to future show scheduling but won't affect already
            scheduled shows.
          </Typography>
        </Paper>

        {/* QUICK ACTIONS */}
        <Paper className="px-6 py-7 rounded-xl mb-6">
          <Typography variant="body1" className="font-bold text-lg mb-3.5">
            Quick Actions
          </Typography>

          <Box className="flex gap-4 flex-wrap">
            {quickActions.map((action) => {
              const IconComponent = action.icon;

              return (
                <Card
                  key={action.id}
                  className="flex-1 min-w-[240px] cursor-pointer"
                  sx={{
                    border: "2px solid #e0e0e0",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "12px",
                    padding: "7px",
                    boxShadow: "none",
                    "&:hover": {
                      boxShadow: "none",
                      backgroundColor: "#ededed",
                    },
                  }}
                >
                  <Box className="flex items-center gap-3">
                    <Box
                      sx={{
                        borderRadius: "8px",
                        padding: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <IconComponent
                        sx={{
                          color: action.iconColor,
                          fontSize: fontSizes.actionIcon,
                        }}
                      />
                    </Box>

                    <Typography variant="body1" fontWeight={500} color="text.primary">
                      {action.label}
                    </Typography>
                  </Box>
                </Card>
              );
            })}
          </Box>
        </Paper>

        {/* SCREEN CARDS */}
        <Box className="grid grid-cols-2 gap-5">
          {screensData.map((screen) => (
            <Card key={screen.id} className="rounded-xl shadow-md py-4">
              <CardContent className="grid gap-y-3">
                <Box className="flex justify-between items-start">
                  <Box>
                    <Typography variant="h6" className="font-bold text-xl mb-1">
                      {screen.name}
                    </Typography>
                    <Box className="flex gap-x-3 items-center">
                      <Typography className="text-xs text-[#666]">🎬 {screen.type}</Typography>
                      <Typography className="text-xs text-[#666]">💺 {screen.seats} seats</Typography>
                      <Typography className="text-xs text-[#666]">⭐ {screen.category}</Typography>
                    </Box>
                  </Box>

                  <Box className="bg-gradient-to-br from-[#667eea] to-[#764ba2] h-[50px] w-[50px] rounded-xl grid place-content-center">
                    <RestartAltIcon sx={{ color: 'white', fontSize: fontSizes.restartIcon }} />
                  </Box>
                </Box>

                <Divider className="my-2" />



                {/* DEFAULT SHOW TIMINGS */}
                <Box className="mt-2">
                  <Typography variant="body2" className="text-sm font-medium mb-3 flex items-center gap-1">
                    ⏰ Default Show Timings
                  </Typography>


                  <Box className="flex flex-wrap gap-2 mb-6">
                    {screen.timings.map((time, index) => (
                      <Chip
                        key={index}
                        label={time}
                        onDelete={() => { }}
                        className="
                          bg-gradient-to-br
                          from-[#667eea]
                          to-[#764ba2]
                          px-[20px] py-[12px]
                          rounded-[20px]
                          flex items-center gap-[10px]
                          text-sm
                          font-medium
                          text-white
                          border-2 border-transparent
                          transition-all
                          duration-300
                          h-auto
                        "
                        classes={{
                          label: "p-0 text-white",
                          deleteIcon:
                            "text-[rgba(255,255,255,0.7)] hover:text-white transition-colors",
                        }}
                      />
                    ))}
                  </Box>


                  <Box className="flex items-center gap-3">
                    <CustomTextField
                      type="time"
                      className="flex-1"
                    />

                    <CustomButton
                      variant="contained"
                      className="
                        bg-[#667eea]
                        rounded-lg
                        text-sm
                        whitespace-nowrap
                        px-4
                        h-[40px]
                        flex items-center
                        shrink-0
                      "
                    >
                      + Add Time
                    </CustomButton>
                  </Box>

                </Box>

                <Box className="flex justify-between items-center mt-3 pt-3 border-t">
                  <Typography variant="body2" className="text-sm" sx={{ color: '#667eea', fontWeight: 500 }}>
                    {screen.timings.length} time slots configured
                  </Typography>

                  <Box className="flex gap-2">
                    <CustomButton variant="contained" className="bg-[#e74c3c] rounded-lg text-xs px-[25px] py-[10px]">
                      Reset
                    </CustomButton>
                    <CustomButton variant="contained" className="bg-[#2ecc71] rounded-lg text-xs  px-[25px] py-[10px]">
                      Save
                    </CustomButton>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* TIMING TEMPLATES */}
        <Paper className="p-6 rounded-xl">
          <Typography variant="h6" className="font-bold mb-4 flex items-center gap-2">
            📌 Timing Templates (Quick Apply)
          </Typography>

          <Box className="grid grid-cols-3 gap-4">
            {timingTemplates.map((template) => (
              <Card
                key={template.id}
                className={`border-[3px] ${template.isSelected ? 'border-[#667eea]' : 'border-[#e0e0e0] hover:border-[#667eea]'} rounded-xl cursor-pointer transition-all`}
                sx={{
                  boxShadow: template.isSelected ? '0 4px 12px rgba(102, 126, 234, 0.15)' : 'none',
                  '&:hover': {
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)'
                  }
                }}
              >
                <CardContent>
                  <Typography className="font-semibold text-base mb-3" variant="h6">
                    {template.name}
                  </Typography>

                  <Box className="flex flex-wrap gap-2 mb-4">
                    {template.timings.map((time, index) => (
                      <Chip
                        key={index}
                        label={time}
                        size="small"
                        className="bg-[#f0f0f0] rounded-[15px] h-auto"
                        classes={{
                          label: "px-[20px] py-[6px] text-xs text-[#666]",
                        }}
                      />
                    ))}
                  </Box>


                  <CustomButton
                    variant="contained"
                    className="
                      w-full
                      mt-[10px]
                      bg-[#667eea]
                      hover:bg-[#5568d3]
                      text-white
                      text-xs
                      font-semibold
                      px-[15px] py-[8px]
                      rounded-[6px]
                      cursor-pointer
                      border-none
                      capitalize
                      transition-all
                      duration-300
                    "
                  >
                    Apply to Selected Screen
                  </CustomButton>

                </CardContent>
              </Card>
            ))}
          </Box>
        </Paper>
      </Box>
    </ClientAppLayout>
  );
};

export default ScreenTimings;