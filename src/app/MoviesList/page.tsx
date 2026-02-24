"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  MenuItem,
  Stack,
  Paper,
  Tabs,
  Tab,
  IconButton,
  FormControl,
  Avatar,
  Chip,
  FormLabel,
  Switch,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import CustomSelect from "@/components/CustomSelect/CustomSelect";
import CustomButton from "@/components/CustomButton/CustomButton";
import { CHIP_STATUS_STYLES } from "@/utils/StatusStyles/statusStyles";
import ClientAppLayout from "@/components/Layout/ClientAppLayout";

interface Movie {
  headline: string;
  title: string;
  language: string;
  duration: string;
  genre: string;
  type: string;
  status: string;
  description: string;
  shows: number;
  tickets: number;
  added: string;
  rating: string;
}

interface MasterMovie {
  headline: string;
  title: string;
  language: string;
  duration: string;
  genre: string;
  type: string;
  description: string;
  shows: number;
  tickets: number;
  added: string;
  rating: string;
}

interface MovieFormData {
  title: string;
  language: string;
  duration: string;
  genre: string;
  type: string;
  rating: string;
  description: string;
}

const COLORS = [
  "bg-purple-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-red-500",
  "bg-yellow-500"
];

const MOVIE_SAMPLE: Movie[] = [
  {
    headline: "Avatar",
    title: "Avatar 3: The Seed Bearer",
    language: "English",
    duration: "192 mins",
    genre: "Sci-Fi/Adventure",
    type: "3D/IMAX",
    status: "Active",
    description:
      "The third installment in the Avatar franchise continues the story of Jake Sully and Neytiri as they explore new regions of Pandora.",
    shows: 24,
    tickets: 2341,
    added: "Nov 10, 2025",
    rating: "UA",
  },
  {
    headline: "Leo",
    title: "Leo",
    language: "Tamil",
    duration: "164 mins",
    genre: "Action/Thriller",
    type: "2D",
    status: "Active",
    description:
      "A cafe owner with a mysterious past is forced to confront his violent history.",
    shows: 18,
    tickets: 1290,
    added: "Oct 12, 2025",
    rating: "U/A",
  },
  {
    headline: "Oppenheimer",
    title: "Oppenheimer",
    language: "English",
    duration: "180 mins",
    genre: "Biography/Drama",
    type: "IMAX",
    status: "Inactive",
    description:
      "The story of the American scientist J. Robert Oppenheimer and his role in the creation of the atomic bomb.",
    shows: 12,
    tickets: 980,
    added: "Aug 20, 2025",
    rating: "A",
  },
  {
    headline: "Kalki",
    title: "Kalki 2898 AD",
    language: "Telugu",
    duration: "181 mins",
    genre: "Sci-Fi/Mythology",
    type: "3D",
    status: "Active",
    description:
      "A futuristic battle involving ancient mythological elements and humanity’s last hope.",
    shows: 22,
    tickets: 2100,
    added: "Sep 5, 2025",
    rating: "U/A",
  },
];


const MASTER_LIST_MOVIES: MasterMovie[] = [
  {
    headline: "Avatar",
    title: "Avatar 3: The Seed Bearer",
    language: "English",
    duration: "192 mins",
    genre: "Sci-Fi/Adventure",
    type: "3D/IMAX",
    description:
      "The third installment in the Avatar franchise continues the story of Jake Sully and Neytiri.",
    shows: 24,
    tickets: 2341,
    added: "Nov 10, 2025",
    rating: "UA",
  },
  {
    headline: "Leo",
    title: "Leo",
    language: "Tamil",
    duration: "164 mins",
    genre: "Action/Thriller",
    type: "2D",
    description: "A cafe owner with a mysterious past becomes the target of a drug cartel.",
    shows: 18,
    tickets: 1290,
    added: "Oct 12, 2025",
    rating: "U/A",
  },
  {
    headline: "Oppenheimer",
    title: "Oppenheimer",
    language: "English",
    duration: "180 mins",
    genre: "Biography/Drama",
    type: "IMAX",
    description:
      "J. Robert Oppenheimer’s role in creating the atomic bomb during WWII.",
    shows: 12,
    tickets: 980,
    added: "Aug 20, 2025",
    rating: "A",
  },
  {
    headline: "Kalki",
    title: "Kalki 2898 AD",
    language: "Telugu",
    duration: "181 mins",
    genre: "Sci-Fi/Mythology",
    type: "3D",
    description:
      "A futuristic war with mythological and ancient elements.",
    shows: 22,
    tickets: 2100,
    added: "Sep 5, 2025",
    rating: "U/A",
  },
];



export default function MoviesPage() {
  const [tabIdx, setTabIdx] = useState<number>(0);
  const [status, setStatus] = useState<string>("All Status");
  const [language, setLanguage] = useState<string>("All Languages");
  const [openEditModal, setOpenEditModal] = useState<boolean>(false);
  const [openManualModal, setOpenManualModal] = useState<boolean>(false);


  // For editing modal
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [movieForm, setMovieForm] = useState<MovieFormData>({
    title: "",
    language: "",
    duration: "",
    genre: "",
    type: "",
    rating: "",
    description: "",

  });

  const [manualLanguage, setManualLanguage] = useState("");
  const [manualGenre, setManualGenre] = useState("");
  const [manualCertificate, setManualCertificate] = useState("");
  const [manualFormat, setManualFormat] = useState("");

  //input fields
  const [searchTerm, setSearchTerm] = useState("");
  const [searchText, setSearchText] = useState("");
  const [movieName, setMovieName] = useState("");
  const [duration, setDuration] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [director, setDirector] = useState("");
  const [leadActors, setLeadActors] = useState("");
  const [distributor, setDistributor] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [description, setDescription] = useState("");


  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");


  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.match("image.*")) {
        alert("Please select an image file");
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert("File size must be less than 2MB");
        return;
      }

      setUploadedImage(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    setImagePreview("");
  };

  const handleAddFromMaster = (movie: MasterMovie) => {
    console.log("Adding movie from master list:", movie);

  };

  return (
    <ClientAppLayout>
      <Box>
        {/* Header */}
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
              Add Movie
            </Typography>
          </Stack>

          <Avatar
            className="font-bold"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <Typography className="p-3 font-bold">RA</Typography>

          </Avatar>
        </Stack>

        {/* Tabs */}
        <Paper className="mb-4 rounded-xl shadow-none px-4 py-6">
          <Tabs
            value={tabIdx}
            onChange={(e, v) => setTabIdx(v)}
            indicatorColor="primary"
            textColor="primary"
          >
            <Tab
              label="My Movies"
              className="text-base font-semibold normal-case"
            />
            <Tab
              label="Select from Master List"
              className="text-base font-semibold normal-case"
            />
            <Tab
              label="Add Movie Manually"
              className="text-base font-semibold normal-case"
            />
          </Tabs>
        </Paper>

        {/* Tab Content */}
        <Box className="bg-white px-6 py-4 rounded-xl">
          {/* Tab 1: My Movies */}
          {tabIdx === 0 && (
            <Box className="p-2">

              <Stack
                direction="row"
                alignItems="center"
                className="mb-4 justify-between w-full"
              >

                {/* LEFT SIDE */}
                <Typography variant="h6" className="font-bold">
                  Movies in Phoenix Theatre
                </Typography>

                {/* RIGHT SIDE */}
                <Stack direction="row" spacing={2}>
                  <FormControl size="small">
                    <CustomSelect value={status} onChange={(e) => setStatus(e.target.value)}>
                      <MenuItem value="All Status">All Status</MenuItem>
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </CustomSelect>
                  </FormControl>

                  <FormControl size="small">
                    <CustomSelect value={language} onChange={(e) => setLanguage(e.target.value)}>
                      <MenuItem value="All Languages">All Languages</MenuItem>
                      <MenuItem value="Tamil">Tamil</MenuItem>
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="Hindi">Hindi</MenuItem>
                    </CustomSelect>
                  </FormControl>
                </Stack>
              </Stack>

              {/* Movie Card */}

              <CustomTextField
                placeholder="Show your movies by name, language, genre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mb-7"
              />

              <Box className="max-h-[390px] overflow-y-auto pr-2"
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
                {MOVIE_SAMPLE.map((movie, idx) => (
                  <Paper key={idx} className="p-4 mb-4 flex items-center rounded-xl  bg-white"
                    sx={{
                      border: "1px solid #d1d5db",
                      boxShadow: "none",
                      "&:hover": {
                        borderColor: "#667eea",
                        boxShadow: "none",
                      },
                      "&:focus": {
                        outline: "none",
                        borderColor: "#d1d5db",
                        boxShadow: "none",
                      },
                    }}
                  >

                    <Box
                      className={`w-24 h-24 mr-4 text-white flex items-center justify-center rounded-lg shadow-lg ${COLORS[idx % COLORS.length]}`}
                    >
                      <Typography className="font-semibold text-xs">
                        {movie.headline}
                      </Typography>
                    </Box>

                    <Box className="flex-1">
                      <Typography className="font-bold text-lg text-gray-600 mt-2">{movie.title}</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" className="my-2  mt-4">
                        <Chip label={movie.language} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.duration} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.rating} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.genre} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.type} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip
                          label={movie.status}
                          size="small"
                          className={CHIP_STATUS_STYLES[movie.status] || "bg-gray-200  rounded-[10px] px-3 py-1 text-xs"}
                        />

                      </Stack>
                      <Typography variant="body2" className="text-gray-600 mt-4">
                        {movie.description}
                      </Typography>
                      <Stack direction="row" spacing={2} className="mt-2">
                        <Typography variant="caption" className="text-gray-500">
                          Added: {movie.added}
                        </Typography>
                        <Typography variant="caption" className="text-gray-500">
                          Shows: {movie.shows} scheduled
                        </Typography>
                        <Typography variant="caption" className="text-gray-500">
                          Tickets sold: {movie.tickets}
                        </Typography>
                      </Stack>
                    </Box>
                    <Stack spacing={2} className="ml-4">

                      <CustomButton
                        startIcon={<EditIcon />}
                        onClick={() => setOpenEditModal(true)}

                        className="text-white capitalize px-6 py-2 ml-4"
                      >
                        Edit
                      </CustomButton>
                      <CustomButton
                        startIcon={<DeleteIcon />}
                        color="error"
                        className="text-white capitalize px-6 py-2 ml-4"
                      >
                        Delete
                      </CustomButton>

                    </Stack>
                  </Paper>
                ))}
              </Box>
            </Box>
          )}

          {/* Tab 2: Master List */}

          {tabIdx === 1 && (
            <Box className="p-2">
              <Typography variant="h6" className="mb-4 font-bold">
                Search Movies
              </Typography>
              <CustomTextField
                placeholder="Search by movies by name, language, genre..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="mb-7"
              />

              <Box className="max-h-[335px] overflow-y-auto pr-2"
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
                {MASTER_LIST_MOVIES.map((movie, idx) => (

                  <Paper
                    key={idx}
                    className="p-4 mb-4 flex items-center rounded-xl bg-white"

                    sx={{
                      border: "1px solid #d1d5db",
                      boxShadow: "none",
                      "&:hover": {
                        borderColor: "#667eea",
                        boxShadow: "none",
                      },
                      "&:focus": {
                        outline: "none",
                        borderColor: "#d1d5db",
                        boxShadow: "none",
                      },
                    }}
                  >


                    <Box
                      className={`w-24 h-24 mr-4 text-white flex items-center justify-center rounded-lg shadow-lg ${COLORS[idx % COLORS.length]}`}
                    >
                      <Typography className="font-semibold text-xs">
                        {movie.headline}
                      </Typography>
                    </Box>

                    {/* Movie Details */}
                    <Box className="flex-1">
                      <Typography className="font-bold text-lg  mt-2">{movie.title}</Typography>

                      {/* Chips */}
                      <Stack direction="row" spacing={1} alignItems="center" className="my-2  mt-4">
                        <Chip label={movie.language} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.duration} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.genre} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.rating} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                        <Chip label={movie.type} size="small" className="bg-#f0f0f0-200  rounded-[10px] px-3 py-1 text-xs" />
                      </Stack>

                      {movie.description && (
                        <Typography variant="body2" className="text-gray-600 mb-1 mt-4">
                          {movie.description}
                        </Typography>
                      )}
                    </Box>

                    {/* Select Button */}
                    <Box className="ml-4">

                      <CustomButton
                        variant="contained"
                        color="primary"
                        size="medium"

                        className="text-white capitalize px-6 py-2 ml-4"
                        onClick={() => handleAddFromMaster(movie)}
                      >
                        Select
                      </CustomButton>

                    </Box>
                  </Paper>

                ))}
              </Box>
            </Box>
          )}

          {/* Tab 3: Add Manually */}

          {tabIdx === 2 && (
            <Box className="bg-white p-6 rounded-2xl">
              <Typography variant="h6" className="mb-6 font-bold text-lg">
                Add Movie from Master List
              </Typography>

              <Stack spacing={4}>


                {/* Movie Poster Section */}
                <Box>
                  <FormLabel className="font-semibold mb-2 block text-base">
                    Movie Poster
                    <Typography
                      component="span"
                      className="text-red-500 text-sm align-super"
                    >
                      *
                    </Typography>
                  </FormLabel>

                  <Box>
                    {imagePreview ? (
                      <Box className="flex gap-6 items-start">
                        {/* Image Preview Column */}
                        <Box className="w-48 flex-shrink-0">
                          <Box
                            component="img"
                            src={imagePreview}
                            alt="Movie poster preview"
                            className="w-full h-64 object-cover rounded-lg shadow-md"
                          />
                          <Typography variant="caption" className="text-gray-500 mt-2 block text-xs">
                            {uploadedImage?.name}
                          </Typography>
                        </Box>

                        {/* Delete Button Column */}
                        <Box className="pt-2">
                          <Button
                            variant="outlined"
                            onClick={handleRemoveImage}
                            className="border-red-200 hover:border-red-300 hover:bg-red-50 text-red-600 py-2 px-4"
                            startIcon={<CloseIcon />}
                            size="medium"
                          >
                            Remove Image
                          </Button>
                          <Typography variant="caption" className="text-gray-500 mt-2 block text-xs">
                            Click to remove and upload new image
                          </Typography>
                        </Box>
                      </Box>
                    ) : (

                      <Box className="flex w-full gap-4">

                        <Box className="w-[30%]">

                          <Button
                            variant="outlined"
                            component="label"
                            className="w-full h-full min-h-[120px] rounded-lg border-2 border-dashed flex flex-col items-center justify-center hover:border-blue-500 transition-colors"
                          >
                            <CloudUploadIcon className="mb-2 text-3xl text-gray-400" />
                            <Typography className="text-gray-600">Click to open</Typography>
                            <input
                              type="file"
                              hidden
                              accept="image/*"
                              onChange={handleFileUpload}
                            />
                          </Button>
                        </Box>

                        <Box className="w-[30%] flex flex-col justify-between">
                          <CustomButton
                            variant="contained"
                            component="label"
                            className="rounded-lg px-1 py-3 w-full h-12"
                            sx={{
                              bgcolor: "#667eea",
                              color: "white",
                              fontWeight: "bold",
                              "&:hover": { bgcolor: "#5a67d8" },
                            }}
                          >
                            Choose File
                            <input
                              type="file"
                              hidden
                              accept="image/*"
                              onChange={handleFileUpload}
                            />
                          </CustomButton>

                          <Typography
                            variant="caption"
                            className="text-gray-500 mt-3 block text-xs"
                          >
                            Recommended: 300×450px, JPG or PNG, Max 2MB
                          </Typography>
                        </Box>

                     
                        <Box className="w-1/5"></Box> 
                      </Box>
                    )}
                  </Box>
                </Box>

                {/* Movie Name */}
                <Box>
                  <FormLabel className="font-semibold mb-2 block text-base">
                    Movie Name
                    <Typography
                      component="span"
                      className="text-red-500 text-sm align-super"
                    >
                      *
                    </Typography>
                  </FormLabel>
                  <CustomTextField
                    placeholder="Enter movie name"
                    value={movieName}
                    onChange={(e) => setMovieName(e.target.value)}
                    className="w-full"
                  />
                </Box>

                {/* Language & Duration Row */}
                <Box className="flex gap-4">
                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Language
                      <Typography
                        component="span"
                        className="text-red-500 text-sm align-super"
                      >
                        *
                      </Typography>
                    </FormLabel>
                    <CustomSelect
                      value={manualLanguage}
                      onChange={(e) => setManualLanguage(e.target.value)}
                      displayEmpty
                      className="w-full"
                    >
                      <MenuItem value="">Select Language</MenuItem>
                      <MenuItem value="Tamil">Tamil</MenuItem>
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="Hindi">Hindi</MenuItem>
                      <MenuItem value="Malayalam">Malayalam</MenuItem>
                      <MenuItem value="Telugu">Telugu</MenuItem>
                      <MenuItem value="Kannada">Kannada</MenuItem>
                      <MenuItem value="Multi Language">Multi Language</MenuItem>
                    </CustomSelect>
                  </Box>

                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Duration (minutes)
                      <Typography
                        component="span"
                        className="text-red-500 text-sm align-super"
                      >
                        *
                      </Typography>
                    </FormLabel>
                    <CustomTextField
                      placeholder="e.g. 165"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full"
                      type="number"
                    />
                  </Box>
                </Box>

                {/* Genre & Certificate Row */}
                <Box className="flex gap-4">
                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Genre
                      <Typography
                        component="span"
                        className="text-red-500 text-sm align-super"
                      >
                        *
                      </Typography>
                    </FormLabel>
                    <CustomSelect
                      value={manualGenre}
                      onChange={(e) => setManualGenre(e.target.value)}
                      displayEmpty
                      className="w-full"
                    >
                      <MenuItem value="">Select Genre</MenuItem>
                      <MenuItem value="Action">Action</MenuItem>
                      <MenuItem value="Comedy">Comedy</MenuItem>
                      <MenuItem value="Adventure">Adventure</MenuItem>
                      <MenuItem value="Drama">Drama</MenuItem>
                      <MenuItem value="Thriller">Thriller</MenuItem>
                      <MenuItem value="Romance">Romance</MenuItem>
                      <MenuItem value="Horror">Horror</MenuItem>
                      <MenuItem value="Sci-Fi">Sci-Fi</MenuItem>
                      <MenuItem value="Documentary">Documentary</MenuItem>
                      <MenuItem value="Animation">Animation</MenuItem>
                      <MenuItem value="Fantasy">Fantasy</MenuItem>
                    </CustomSelect>
                  </Box>

                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Certificate
                      <Typography
                        component="span"
                        className="text-red-500 text-sm align-super"
                      >
                        *
                      </Typography>
                    </FormLabel>
                    <CustomSelect
                      value={manualCertificate}
                      onChange={(e) => setManualCertificate(e.target.value)}
                      displayEmpty
                      className="w-full"
                    >
                      <MenuItem value="">Select Certificate</MenuItem>
                      <MenuItem value="U">U (Universal)</MenuItem>
                      <MenuItem value="UA">UA (Parental Guidance)</MenuItem>
                      <MenuItem value="A">A (Adults Only)</MenuItem>
                      <MenuItem value="R">R (Restricted)</MenuItem>
                    </CustomSelect>
                  </Box>
                </Box>

                {/* Release Date & Format Row */}
                <Box className="flex gap-4">
                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Release Date
                      <Typography
                        component="span"
                        className="text-red-500 text-sm align-super"
                      >
                        *
                      </Typography>
                    </FormLabel>
                    <CustomTextField
                      type="date"
                      value={releaseDate}
                      onChange={(e) => setReleaseDate(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                      className="w-full"
                    />
                  </Box>

                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Format
                      <Typography
                        component="span"
                        className="text-red-500 text-sm align-super"
                      >
                        *
                      </Typography>
                    </FormLabel>
                    <CustomSelect
                      value={manualFormat}
                      onChange={(e) => setManualFormat(e.target.value)}
                      displayEmpty
                      className="w-full"
                    >
                      <MenuItem value="">Select Format</MenuItem>
                      <MenuItem value="2D">2D</MenuItem>
                      <MenuItem value="3D">3D</MenuItem>
                      <MenuItem value="IMAX">IMAX</MenuItem>
                      <MenuItem value="4DX">4DX</MenuItem>
                      <MenuItem value="IMAX 3D">IMAX 3D</MenuItem>
                    </CustomSelect>
                  </Box>
                </Box>

                {/* Director & Cast Row */}
                <Box className="flex gap-4">
                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Director
                    </FormLabel>
                    <CustomTextField
                      placeholder="Director name"
                      value={director}
                      onChange={(e) => setDirector(e.target.value)}
                      className="w-full"
                    />
                  </Box>

                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Cast (Main Actors)
                    </FormLabel>
                    <CustomTextField
                      placeholder="Lead actors (comma separated)"
                      value={leadActors}
                      onChange={(e) => setLeadActors(e.target.value)}
                      className="w-full"
                    />
                  </Box>
                </Box>

                {/* Distributor & Contact Row */}
                <Box className="flex gap-4">
                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Distributor
                    </FormLabel>
                    <CustomTextField
                      placeholder="Distributor name"
                      value={distributor}
                      onChange={(e) => setDistributor(e.target.value)}
                      className="w-full"
                    />
                  </Box>

                  <Box className="flex-1">
                    <FormLabel className="font-semibold mb-2 block text-base">
                      Distributor Contact
                    </FormLabel>
                    <CustomTextField
                      placeholder="Contact number"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="w-full"
                      type="tel"
                    />
                  </Box>
                </Box>

                {/* Description */}
                <Box>
                  <FormLabel className="font-semibold mb-2 block text-base">
                    Description
                  </FormLabel>
                  <CustomTextField
                    multiline
                    rows={4}
                    placeholder="Enter movie description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full"
                    sx={{
                      "& .MuiInputBase-inputMultiline": {
                        padding: "12px 14px", // same as normal inputs
                      },
                    }}
                  />
                </Box>

                {/* Active for Scheduling */}
                <Box>
                  <FormLabel className="font-semibold mb-2 block text-base">
                    Active for Scheduling
                  </FormLabel>
                  <Box className="flex items-center gap-3">
                    <Switch
                      disableRipple
                      sx={{
                        width: 51,
                        height: 31,
                        padding: 0,
                        overflow: "visible",

                        "& .MuiSwitch-switchBase": {
                          padding: 0,
                          top: "2px",
                          left: "2px",
                          position: "absolute",
                          transition: "all 0.2s ease-out",

                          "&.Mui-checked": {
                            transform: "translateX(20px)",
                            color: "#fff",

                            "& + .MuiSwitch-track": {
                              backgroundColor: "#34C759",
                              opacity: 1,
                            },
                          },
                        },

                        "& .MuiSwitch-thumb": {
                          width: 27,
                          height: 27,
                          borderRadius: "50%",
                          backgroundColor: "#fff",
                          boxShadow:
                            "0px 3px 8px rgba(0,0,0,0.15), 0px 3px 1px rgba(0,0,0,0.06)",
                        },

                        "& .MuiSwitch-track": {
                          borderRadius: 16,
                          backgroundColor: "#e9e9eb",
                          opacity: 1,
                          boxSizing: "border-box",
                          transition: "all 0.2s ease-out",
                        },
                      }}
                    />

                    <Typography className="text-gray-600 text-sm">
                      Activate this movie for show scheduling
                    </Typography>
                  </Box>
                </Box>

                {/* Action Buttons */}
                <Stack direction="row" justifyContent="flex-end" spacing={2} className="mt-2">
                  <CustomButton
                    variant="outlined"
                    className="rounded-lg px-8 py-2.5 font-medium"
                    onClick={() => setTabIdx(0)}
                    sx={{
                      borderColor: "#d1d5db",
                      color: "#4b5563",
                      "&:hover": {
                        borderColor: "#9ca3af",
                        backgroundColor: "#f9fafb"
                      }
                    }}
                  >
                    Cancel
                  </CustomButton>
                  <CustomButton
                    variant="contained"
                    className="rounded-lg px-8 py-2.5 font-medium"
                    sx={{
                      bgcolor: "#667eea",
                      color: "white",
                      fontWeight: "600",
                      "&:hover": {
                        bgcolor: "#5a67d8",
                        boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)"
                      },
                    }}
                  >
                    Add Movie
                  </CustomButton>
                </Stack>
              </Stack>
            </Box>
          )}

        </Box>
      </Box>
    </ClientAppLayout>
  );
}


