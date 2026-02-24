"use client";
import { fontSizes, colors, gradients } from '@/config/themeConfig';

import { useState } from "react";
import {
  Button,
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  MenuItem,
  Paper,
  Chip,
  Stack,
  SelectChangeEvent,
} from "@mui/material";

import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomButton from "@/components/CustomButton/CustomButton";
import { STATUS_STYLES } from "@/utils/StatusStyles/statusStyles";
import ClientAppLayout from "@/components/Layout/ClientAppLayout";
import CommonForm from "@/components/CommonForm/CommonForm";
import { FormField } from "@/components/CommonForm/types";

type schduleDetail = {
  id: number;
  movie: string;
  date: string;
  screenTime: string;
  time: string;
  screen: string;
  type: string;
  duration: number;
  language: string;
  soldTickets: number;
  ticketPrice: number;
  totalTickets: number;
  percentSold: number;
  rating: string;
  status: string;
};

const ShowSheduling = () => {

  const [searchText, setSearchText] = useState("");
  const [status, setStatus] = useState("all");
  const [screen, setScreen] = useState("all");
  const [movie, setMovie] = useState("all");

  // Separate data arrays
  const screens = [
    { screen: "Screen 1", type: "IMAX 3D", seats: "250 slots" },
    { screen: "Screen 2", type: "Standard 2D", seats: "200 slots" },
    { screen: "Screen 3", type: "Standard 2D", seats: "250 slots" },
    { screen: "Screen 4", type: "4DX", seats: "150 slots" },
  ];

  const [schedule, setSchedule] = useState<schduleDetail[]>([
    {
      id: 1,
      movie: "Leo",
      date: "2025-11-16",
      screenTime: "9:30 AM",
      time: "9:30 AM - 12:42 PM",
      screen: "Screen 1",
      type: "IMAX 3D",
      duration: 192,
      language: "English",
      ticketPrice: 150,
      soldTickets: 250,
      totalTickets: 300,
      percentSold: Math.round((250 / 300) * 100),
      rating: "UA",
      status: "Scheduled",
    },
    {
      id: 2,
      movie: "Avatar 3: The Seed Bearer",
      date: "2025-11-17",
      screenTime: "2:00 PM",
      time: "2:00 PM - 5:12 PM",
      screen: "Screen 2",
      type: "IMAX 3D",
      duration: 192,
      language: "Tamil",
      ticketPrice: 180,
      soldTickets: 200,
      totalTickets: 300,
      percentSold: Math.round((200 / 300) * 100),
      rating: "UA",
      status: "Completed",
    },
    {
      id: 3,
      movie: "Bison",
      date: "2025-11-16",
      screenTime: "6:00 PM",
      time: "6:00 PM - 9:12 PM",
      screen: "Screen 3",
      type: "Standard 2D",
      duration: 164,
      language: "Hindi",
      ticketPrice: 150,
      soldTickets: 220,
      totalTickets: 300,
      percentSold: Math.round((220 / 300) * 100),
      rating: "UA",
      status: "Cancelled",
    },
    // Add more items to test scrolling
    {
      id: 4,
      movie: "Avengers: Endgame",
      date: "2025-11-16",
      screenTime: "10:00 AM",
      time: "10:00 AM - 1:12 PM",
      screen: "Screen 1",
      type: "IMAX 3D",
      duration: 182,
      language: "English",
      ticketPrice: 200,
      soldTickets: 280,
      totalTickets: 300,
      percentSold: Math.round((280 / 300) * 100),
      rating: "UA",
      status: "Scheduled",
    },
    {
      id: 5,
      movie: "Spider-Man: No Way Home",
      date: "2025-11-16",
      screenTime: "4:00 PM",
      time: "4:00 PM - 7:12 PM",
      screen: "Screen 2",
      type: "Standard 2D",
      duration: 148,
      language: "Tamil",
      ticketPrice: 170,
      soldTickets: 240,
      totalTickets: 300,
      percentSold: Math.round((240 / 300) * 100),
      rating: "UA",
      status: "Completed",
    },
    {
      id: 6,
      movie: "The Batman",
      date: "2025-11-16",
      screenTime: "8:00 PM",
      time: "8:00 PM - 11:12 PM",
      screen: "Screen 4",
      type: "4DX",
      duration: 176,
      language: "Hindi",
      ticketPrice: 220,
      soldTickets: 150,
      totalTickets: 200,
      percentSold: Math.round((150 / 200) * 100),
      rating: "UA",
      status: "Scheduled",
    },
  ]);

  const [open, setOpen] = useState(false);
  const [view, setView] = useState(true);

  function createSchedule() {
    setOpen(true);
  }

  function deleteSchedule(id: number) {
    setSchedule(schedule.filter((s) => s.id !== id));
  }

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchText(e.target.value);
  }
  function handleStatusChange(e: SelectChangeEvent<string>) {
    setStatus(e.target.value);
  }
  function handleScreenChange(e: SelectChangeEvent<string>) {
    setScreen(e.target.value);
  }
  function handleMovieChange(e: SelectChangeEvent<string>) {
    setMovie(e.target.value);
  }

  const showScheduleFields: FormField[] = [
    {
      name: "movie",
      label: "Movie",
      type: "select",
      required: true,
      options: [
        { label: "Leo", value: "Leo" },
        { label: "Avatar 3: The Seed Bearer", value: "Avatar 3: The Seed Bearer" },
        { label: "Bison", value: "Bison" },
        { label: "Avengers: Endgame", value: "Avengers: Endgame" },
        { label: "Spider-Man: No Way Home", value: "Spider-Man: No Way Home" },
        { label: "The Batman", value: "The Batman" },
      ],
    },
    {
      name: "date",
      label: "Date",
      type: "date",
      required: true,
    },
    {
      name: "screenTime",
      label: "Show Time",
      type: "time",
      required: true,
    },
    {
      name: "screen",
      label: "Screen",
      type: "select",
      required: true,
      options: [
        { label: "Screen 1", value: "Screen 1" },
        { label: "Screen 2", value: "Screen 2" },
        { label: "Screen 3", value: "Screen 3" },
        { label: "Screen 4", value: "Screen 4" },
      ],
    },
    {
      name: "type",
      label: "Screen Type",
      type: "select",
      required: true,
      options: [
        { label: "IMAX 3D", value: "IMAX 3D" },
        { label: "Standard 2D", value: "Standard 2D" },
        { label: "4DX", value: "4DX" },
      ],
    },
    {
      name: "duration",
      label: "Duration (minutes)",
      type: "number",
      required: true,
      inputProps: { min: 60, max: 300, step: 1 },
    },
    {
      name: "language",
      label: "Language",
      type: "select",
      required: true,
      options: [
        { label: "English", value: "English" },
        { label: "Tamil", value: "Tamil" },
        { label: "Hindi", value: "Hindi" },
      ],
    },
    {
      name: "ticketPrice",
      label: "Ticket Price (₹)",
      type: "number",
      required: true,
      inputProps: { min: 100, max: 1000, step: 10 },
    },
    {
      name: "totalTickets",
      label: "Total Tickets",
      type: "number",
      required: true,
      inputProps: { min: 50, max: 500, step: 10 },
    },
    {
      name: "rating",
      label: "Rating",
      type: "select",
      required: true,
      options: [
        { label: "UA", value: "UA" },
        { label: "U", value: "U" },
        { label: "A", value: "A" },
      ],
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: [
        { label: "Scheduled", value: "Scheduled" },
        { label: "Completed", value: "Completed" },
        { label: "Cancelled", value: "Cancelled" },
      ],
    },
  ];

  // Replace the existing open state with these states
  const [openForm, setOpenForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<schduleDetail | null>(null);

  const handleEdit = (id: number) => {
    const scheduleToEdit = schedule.find(s => s.id === id);
    if (scheduleToEdit) {
      setEditingSchedule(scheduleToEdit);
      setIsEditing(true);
      setOpenForm(true);
    }
  };


  return (
    <ClientAppLayout>
      <Box>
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
              Show Scheduling
            </Typography>
          </Stack>


          <CustomButton
            className="bg-[#667eea] text-white capitalize px-6 py-2"
            sx={{ fontWeight: "bold", fontSize: fontSizes.tableHeaderBold }}
            onClick={() => setOpenForm(true)}
            size="small"
            variant="contained"
          >
            +Schedule New Show
          </CustomButton>
        </Stack>

        <Card className="bg-white px-4 py-1 rounded-xl mb-6">
          <CardContent className="flex justify-between ">
            <Box className="flex items-center gap-x-2">
              <Button className="bg-[#f0f0f0] text-black">
                <ArrowLeftIcon fontSize="medium" />
              </Button>
              Monday November 17
              <Button className="bg-[#f0f0f0] text-black">
                <ArrowRightIcon fontSize="medium" />
              </Button>
              <Button className=" bg-[#f0f0f0] hover:bg-[#667eea] hover:text-white  text-black">
                Today
              </Button>
            </Box>
            <Box className="inline-flex rounded-lg bg-[#f0f0f0] p-1">
              <Button
                onClick={() => setView(true)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200
                   ${view
                    ? "bg-[#667eea] text-white shadow"
                    : "bg-transparent text-gray-600 hover:text-black"
                  }`}
              >
                Timeline
              </Button>

              <Button
                onClick={() => setView(false)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200
                   ${!view
                    ? "bg-[#667eea] text-white shadow"
                    : "bg-transparent text-gray-600 hover:text-black"
                  }`}
              >
                List View
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card className="bg-white px-4 py-1 rounded-xl mb-6">
          <CardContent className="flex gap-x-3">
            {screens.map((scr) => (
              <Box
                key={scr.screen}
                className="group bg-[#f0f0f0] hover:bg-[#667eea] hover:text-white px-6 py-4 rounded-lg"
              >
                <Typography
                  variant="subtitle1"
                  className="font-bold text-sm"
                >
                  {scr.screen}
                </Typography>
                <Typography
                  variant="body2"
                  className="font-bold text-xs text-gray-600 group-hover:text-white"
                >
                  {scr.type} • {scr.seats}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>

        {view ? (
          <Paper className="bg-white px-10 py-5 rounded-xl mb-6">
            {schedule.length > 0 && (
              <Box>
                <Box className="flex justify-between mb-5">
                  <Typography variant="h6" className="font-bold">
                    Today's Schedule - Screen 1
                  </Typography>
                  <Typography variant="subtitle2" className="text-[#666]">
                    {schedule.length} shows scheduled
                  </Typography>
                </Box>
                <Box
                  className="overflow-y-auto pr-2"
                  sx={{
                    maxHeight: '320px',
                    '&::-webkit-scrollbar': {
                      width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                      background: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                      background: '#c1c1c1',
                      borderRadius: '3px',
                      '&:hover': {
                        background: '#a1a1a1',
                      },
                    },
                  }}
                >
                  {schedule.map((s) => (
                    <Box key={s.id} className="flex gap-x-5 mb-4">
                      <Typography className="my-auto text-[#666]" variant="subtitle2">
                        {s.screenTime}
                      </Typography>
                      <Box className="grow bg-gradient-to-r from-[#2ecc71] to-[#27ae60] flex justify-between items-center p-3 rounded-lg text-white">
                        <Box>
                          <Typography className="font-black">{s.movie}</Typography>
                          <Typography variant="subtitle2">{s.time}</Typography>
                          <Typography variant="subtitle2">{s.type}</Typography>
                        </Box>
                        <Box>
                          <Chip
                            label={s.status}
                            className="px-2 py-2 bg-[rgba(255,255,255,0.3)] text-white"
                          />
                          <Typography
                            className="text-center mt-2 text-xs"
                            variant="subtitle2"
                          >
                            {s.soldTickets}/{s.totalTickets} seats sold
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          </Paper>
        ) : (
          <Paper className="bg-white px-10 py-5 rounded-xl mb-6">
            <Typography variant="h6" className="font-bold text-gray-900 mb-4 text-lg">
              Show Scheduling
            </Typography>

            <Box className="grid grid-cols-[3fr_repeat(3,1fr)] gap-x-3 mb-3">
              <CustomTextField
                placeholder="Search By Movie Name"
                value={searchText}
                onChange={handleSearchChange}
              />
              <Box>
                <CustomSelect value={status} onChange={handleStatusChange}>
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                  <MenuItem value="Scheduled">Scheduled</MenuItem>
                  <MenuItem value="Cancelled">Cancelled</MenuItem>
                </CustomSelect>
              </Box>
              <Box>
                <CustomSelect value={screen} onChange={handleScreenChange}>
                  <MenuItem value="all">All Screens</MenuItem>
                  <MenuItem value="Screen1">Screen 1</MenuItem>
                  <MenuItem value="Screen2">Screen 2</MenuItem>
                  <MenuItem value="Screen3">Screen 3</MenuItem>
                </CustomSelect>
              </Box>
              <CustomSelect value={movie} onChange={handleMovieChange}>
                <MenuItem value="all">All Movies</MenuItem>
                <MenuItem value="leo">Leo</MenuItem>
                <MenuItem value="Bison">Bison</MenuItem>
                <MenuItem value="avatar">Avatar 3</MenuItem>
              </CustomSelect>
            </Box>

            {schedule.length > 0 && (
              <Box
                className="max-h-[430px] overflow-y-auto pr-2"
                sx={{
                  '&::-webkit-scrollbar': {
                    width: '6px',
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'transparent',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: '#c1c1c1',
                    borderRadius: '3px',
                    '&:hover': {
                      background: '#a1a1a1',
                    },
                  },
                }}
              >
                <Box className="flex flex-col gap-y-5">
                  {schedule.map((s) => (
                    <Card
                      key={s.id}
                      className="flex items-center justify-between p-5 mb-4 rounded-xl bg-white border border-gray-300 hover:border-[#667eea]"
                      sx={{ boxShadow: "none" }}
                    >
                      <Box className="flex items-center gap-6">
                        <Typography className="bg-[#667eea] text-white rounded-lg px-4 py-2 font-bold text-sm min-w-[90px] text-center">
                          {s.screenTime}
                        </Typography>
                        <Box className="flex flex-col gap-y-1">
                          <Typography className="font-extrabold text-lg">{s.movie}</Typography>
                          <Box className="flex gap-x-2 text-sm text-gray-500">
                            <Typography className="bg-gray-200  rounded-[10px] px-3 py-1 text-xs">{s.screen}</Typography>
                            <Typography className="bg-gray-200 rounded-[10px] px-3 py-1 text-xs">{s.type}</Typography>
                            <Typography className="bg-gray-200  rounded-[10px] px-3 py-1 text-xs">{s.duration} mins</Typography>
                            <Typography className="bg-gray-200  rounded-[10px] px-3 py-1 text-xs">{s.rating}</Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box className="flex items-center gap-8">
                        {/* Sale info */}
                        <Box className="text-right mr-4">
                          <Typography className="font-bold text-xl text-[#1a1a2e]">{s.percentSold}%</Typography>
                          <Typography className="text-xs text-gray-400">{s.soldTickets}/{s.totalTickets} sold</Typography>
                        </Box>
                        <Typography
                          className={`px-4 py-1 rounded-full text-sm 
                        ${STATUS_STYLES[s.status] || "bg-gray-100 text-gray-600"}`}
                        >
                          {s.status}
                        </Typography>

                        <Box className="flex flex-col gap-y-2">

                          <CustomButton
                            className="rounded-md px-10 py-1 bg-[#3498db] text-white"
                            onClick={() => handleEdit(s.id)}
                          >
                            Edit
                          </CustomButton>

                          {s.status === "Completed" ? (
                            <CustomButton
                              onClick={() => deleteSchedule(s.id)}
                              className="rounded-md px-3 py-1 bg-gray-400 text-white"
                            >
                              Delete
                            </CustomButton>
                          ) : (
                            <CustomButton
                              className="rounded-md px-3 py-1 bg-[#c0392b] text-white"
                            >
                              Cancel
                            </CustomButton>
                          )}
                        </Box>
                      </Box>
                    </Card>
                  ))}
                </Box>
              </Box>
            )}
          </Paper>
        )}
      </Box>

      {/* Replace the entire Dialog component with this CommonForm */}
      <CommonForm
        open={openForm}
        title={isEditing ? "Edit Show Schedule" : "Schedule New Show"}
        fields={showScheduleFields}
        initialValues={isEditing && editingSchedule ? {
          movie: editingSchedule.movie || "",
          date: editingSchedule.date || "",
          screenTime: editingSchedule.screenTime || "",
          screen: editingSchedule.screen || "",
          type: editingSchedule.type || "Standard 2D",
          duration: editingSchedule.duration.toString() || "120",
          language: editingSchedule.language || "English",
          ticketPrice: editingSchedule.ticketPrice.toString() || "150",
          totalTickets: editingSchedule.totalTickets.toString() || "300",
          rating: editingSchedule.rating || "UA",
          status: editingSchedule.status || "Scheduled"
        } : undefined}
        onClose={() => {
          setOpenForm(false);
          setIsEditing(false);
          setEditingSchedule(null);
        }}
        onSubmit={(data) => {
          console.log("Schedule Data:", data);

          // Calculate end time (assuming start time is in 12-hour format)
          const startTime = data.screenTime;
          const duration = parseInt(data.duration);
          // Simple time calculation - you might want a more robust solution
          const timeDisplay = `${startTime} - Add Duration Logic`;

          if (isEditing && editingSchedule) {
            // Update existing schedule
            setSchedule(prev => prev.map(item =>
              item.id === editingSchedule.id ? {
                ...item,
                movie: data.movie,
                date: data.date,
                screenTime: data.screenTime,
                time: timeDisplay,
                screen: data.screen,
                type: data.type,
                duration: parseInt(data.duration),
                language: data.language,
                ticketPrice: parseInt(data.ticketPrice),
                totalTickets: parseInt(data.totalTickets),
                rating: data.rating,
                status: data.status,
                // Keep soldTickets and percentSold as they were
              } : item
            ));
          } else {
            // Add new schedule
            const newId = schedule.length > 0 ? Math.max(...schedule.map(s => s.id)) + 1 : 1;
            const newSchedule: schduleDetail = {
              id: newId,
              movie: data.movie,
              date: data.date,
              screenTime: data.screenTime,
              time: timeDisplay,
              screen: data.screen,
              type: data.type,
              duration: parseInt(data.duration),
              language: data.language,
              ticketPrice: parseInt(data.ticketPrice),
              soldTickets: 0, // Default value
              totalTickets: parseInt(data.totalTickets),
              percentSold: 0, // Default value
              rating: data.rating,
              status: data.status
            };

            setSchedule(prev => [...prev, newSchedule]);
          }

          setOpenForm(false);
          setIsEditing(false);
          setEditingSchedule(null);
        }}
        submitButtonText={isEditing ? "Update Schedule" : "Create Schedule"}
        cancelButtonText="Cancel"
      />
    </ClientAppLayout>
  );
};

export default ShowSheduling;