"use client";
import { fontSizes, colors, gradients } from '@/config/themeConfig';

import CustomButton from "@/components/CustomButton/CustomButton";
import { Box, Card, CardContent, Divider, IconButton, Paper, Stack, Switch, Typography } from "@mui/material";
import { JSX, useState } from "react";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import CustomTextField from "@/components/CustomSearchInput/CustomSearchInput";
import KingBedIcon from '@mui/icons-material/KingBed';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import CelebrationIcon from "@mui/icons-material/Celebration";
import EventIcon from "@mui/icons-material/Event";
import StarIcon from "@mui/icons-material/Star";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import PriceChangeIcon from '@mui/icons-material/PriceChange';
import AddIcon from '@mui/icons-material/Add';
import ClientAppLayout from "@/components/Layout/ClientAppLayout";

interface PricingCardType {
  heading: string;
  icon: React.ReactNode;
  iconBgColor: string;
  weekdayPrice: string;
  seatCount: string;
}

interface DayType {
  title: string;
  subtitle: string;
  icon: JSX.Element;
  iconBgColor: string;
  multiplier: string;
  example: string;
  exampleBgColor: string;
  exampleTextColor: string;
}

interface SpecialDate {
  id: number;
  date: string;
  eventName: string;
  description: string;
  percentage: string;
}

export default function TicketPricing() {

  const screens = [
    { screen: "Screen 1", type: "IMAX 3D", seats: "250 slots" },
    { screen: "Screen 2", type: "Standard 2D", seats: "200 slots" },
    { screen: "Screen 3", type: "Standard 2D", seats: "250 slots" },
    { screen: "Screen 4", type: "4DX", seats: "150 slots" },
  ];

  const pricingCards: PricingCardType[] = [
    {
      heading: "Silver",
      icon: <MilitaryTechIcon sx={{ color: '#7c3aed' }} />,
      iconBgColor: '#ede9fe',
      weekdayPrice: '260',
      seatCount: '45'
    },
    {
      heading: "Gold",
      icon: <EmojiEventsIcon sx={{ color: '#f59e0b' }} />,
      iconBgColor: '#fef3c7',
      weekdayPrice: '350',
      seatCount: '120'
    },
    {
      heading: "Platinum",
      icon: <WorkspacePremiumIcon sx={{ color: '#06b6d4' }} />,
      iconBgColor: '#cffafe',
      weekdayPrice: '450',
      seatCount: '65'
    },
    {
      heading: "VIP Lounge",
      icon: <KingBedIcon sx={{ color: '#dc2626' }} />,
      iconBgColor: '#fee2e2',
      weekdayPrice: '600',
      seatCount: '20'
    },
  ];

  const dayTypePricing: DayType[] = [
    {
      title: 'Weekend',
      subtitle: 'Sat & Sun',
      icon: <EventIcon sx={{ color: '#3b82f6' }} />,
      iconBgColor: '#dbeafe',
      multiplier: '1.2',
      example: 'Example: ₹250 → ₹300 (+20%)',
      exampleBgColor: '#e8f5e9',
      exampleTextColor: '#2e7d32'
    },
    {
      title: 'Holidays',
      subtitle: 'Sat & Sun',
      icon: <CelebrationIcon sx={{ color: '#f59e0b' }} />,
      iconBgColor: '#fef3c7',
      multiplier: '1.5',
      example: 'Example: ₹250 → ₹300 (+20%)',
      exampleBgColor: '#e8f5e9',
      exampleTextColor: '#2e7d32'
    },
    {
      title: 'First Day',
      subtitle: 'Sat & Sun',
      icon: <StarIcon sx={{ color: '#8b5cf6' }} />,
      iconBgColor: '#ede9fe',
      multiplier: '1.3',
      example: 'Example: ₹250 → ₹300 (+20%)',
      exampleBgColor: '#e8f5e9',
      exampleTextColor: '#2e7d32'
    },
    {
      title: 'Matinee',
      subtitle: 'Sat & Sun',
      icon: <WbSunnyIcon sx={{ color: '#f97316' }} />,
      iconBgColor: '#ffedd5',
      multiplier: '0.8',
      example: 'Example: ₹250 → ₹300 (+20%)',
      exampleBgColor: '#fff3e0',
      exampleTextColor: '#e65100'
    }
  ];

  const [specialDates, setSpecialDates] = useState<SpecialDate[]>([
    {
      id: 1,
      date: '2025-12-31',
      eventName: "New Year's Eve",
      description: 'Premium pricing',
      percentage: '100'
    },
    {
      id: 2,
      date: '2025-11-14',
      eventName: 'Diwali',
      description: 'Festival pricing',
      percentage: '75'
    }
  ]);

  const [weekdayPrices, setWeekdayPrices] = useState<Record<string, string>>({
    Silver: '260',
    Gold: '350',
    Platinum: '450',
    'VIP Lounge': '600'
  });

  const [multipliers, setMultipliers] = useState<Record<string, string>>({
    Weekend: '1.2',
    Holidays: '1.5',
    'First Day': '1.3',
    Matinee: '0.8'
  });

  const handleAddSpecialDate = () => {
    setSpecialDates([
      ...specialDates,
      {
        id: Date.now(),
        date: '',
        eventName: '',
        description: '',
        percentage: ''
      }
    ]);
  };

  const handleRemoveSpecialDate = (id: number) => {
    setSpecialDates(specialDates.filter(date => date.id !== id));
  };

  const handleWeekdayPriceChange = (category: string, value: string) => {
    setWeekdayPrices(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleMultiplierChange = (dayType: string, value: string) => {
    setMultipliers(prev => ({
      ...prev,
      [dayType]: value
    }));
  };

  const quickActions = [
    {
      id: 'copy',
      label: 'Copy from Another Screen',
      icon: ContentCopyIcon,
      iconColor: '#F04438',
      bgColor: '#FEF3F2',
      onClick: () => {
        // Handle copy action
      }
    },
    {
      id: 'apply',
      label: 'Apply to All Screens',
      icon: DoneAllIcon,
      iconColor: '#2E90FA',
      bgColor: '#EFF8FF',
      onClick: () => {
        // Handle apply action
      }
    },
    {
      id: 'reset',
      label: 'Reset to Defaults',
      icon: RestartAltIcon,
      iconColor: '#7F56D9',
      bgColor: '#F4F3FF',
      onClick: () => {
        // Handle reset action
      }
    },
  ];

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
          <IconButton className="bg-gray-200 rounded-lg text-black hover:bg-gray-300 ">
            <KeyboardBackspaceIcon />
          </IconButton>
          <Typography variant="h5" className="font-bold text-gray-900">
            Ticket Pricing Configuration
          </Typography>
        </Stack>

        <CustomButton
          className="bg-[#2ecc71] text-white capitalize px-6 py-2"
          sx={{ fontWeight: "bold", fontSize: fontSizes.tableHeaderBold }}
          size="small"
          variant="contained"
        >
          Save All Changes
        </CustomButton>
      </Stack>
      <Paper className="p-5 rounded-xl mb-6">
        <Typography className="font-bold mb-2.5" variant="body1">
          About Ticket Pricing
        </Typography>
        <Typography variant="body2" className="mt-2 text-sm">
          Define default show timings for each screen. These timings serve as
          templates when scheduling shows. For blockbuster movies or high
          demand, you can add additional shows beyond these defaults. Changes
          will apply to future show scheduling but won't affect already
          scheduled shows.
        </Typography>
      </Paper>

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
                className="flex-1 min-w-[240px] cursor-pointer "
                sx={{
                  border: '2px solid #e0e0e0',
                  backgroundColor: "#f0f0f0",
                  borderRadius: '12px',
                  padding: '7px',
                  boxShadow: 'none',
                  '&:hover': {
                    boxShadow: 'none'
                  }
                }}
                onClick={action.onClick}
              >
                <Box className="flex items-center gap-3">
                  <Box
                    sx={{
                      borderRadius: '8px',
                      padding: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComponent sx={{ color: action.iconColor, fontSize: fontSizes.actionIcon }} />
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

      <Paper className="p-7 mb-7 rounded-xl">
        <Typography variant="h6" className="mb-5 font-bold ">
          Base Pricing - Seat Categories
        </Typography>

        <Divider></Divider>

        <Box className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 mt-5">
          {pricingCards.map((card, i) => (
            <Card
              className="p-5 rounded-lg border border-gray-200"
              key={i}
              sx={{
                backgroundColor: "#f8f9fa",
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                  borderColor: '#667eea'
                }
              }}
            >
              <CardContent className="p-0">
                <Box className="flex justify-between items-center mb-4">
                  <Typography variant="h6" className="font-semibold text-gray-900">
                    {card.heading}
                  </Typography>
                  <Box
                    className="p-2.5 rounded-lg"
                    sx={{
                      backgroundColor: card.iconBgColor || '#f3f4f6'
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>

                <Box>
                  <Typography variant="body2" className="text-gray-600 mb-1.5 font-medium">
                    Weekday Price
                  </Typography>

                  <Box className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 font-semibold text-gray-700 z-10">₹</span>
                    <Box sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: 'white',
                        '& input': {
                          paddingLeft: '32px',
                          fontWeight: 600,
                          fontSize: fontSizes.dashboardFont,
                          color: '#1f2937',
                        },
                        '& fieldset': {
                          borderColor: '#e5e7eb',
                        },
                        '&:hover fieldset': {
                          borderColor: '#d1d5db',
                        },
                      },
                    }}>
                      <CustomTextField
                        placeholder="250"
                        value={weekdayPrices[card.heading] || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                          handleWeekdayPriceChange(card.heading, e.target.value)
                        }
                      />
                    </Box>
                  </Box>

                  <Typography variant="caption" className="text-gray-500 mt-2 block">
                    {card.seatCount} seats in this category
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Paper>


      <Paper className="p-7 mb-7 rounded-xl">
        <Typography variant="h6" className="mb-2 font-bold">
          Day Type Pricing Multipliers
        </Typography>
        <Divider></Divider>

        <Typography variant="body2" className="text-gray-600 mb-5 mt-5">
          Set multipliers for different day types. The base price will be multiplied by these values.
        </Typography>

        <Box className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {dayTypePricing.map((card, i) => (
            <Card
              key={i}
              className="p-5 rounded-lg"
              sx={{
                backgroundColor: '#fff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                border: '3px solid #e0e0e0',
                transition: 'border-color 0.3s ease',
                '&:hover': {
                  borderColor: '#667eea',
                  backgroundColor: '#f8f9ff',
                }
              }}
            >
              <CardContent className="p-0">
                <Box className="flex items-start gap-3 mb-4">
                  <Box
                    className="p-2.5 rounded-lg"
                    sx={{ backgroundColor: card.iconBgColor }}
                  >
                    {card.icon}
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" className="font-semibold text-gray-900">
                      {card.title}
                    </Typography>
                    <Typography variant="caption" className="text-gray-500">
                      {card.subtitle}
                    </Typography>
                  </Box>
                </Box>

                <Box className="flex items-center gap-3 mb-3">
                  <Typography variant="body2" className="text-gray-700 font-medium min-w-[70px]">
                    Multiplier:
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <CustomTextField
                      value={multipliers[card.title] || card.multiplier}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        handleMultiplierChange(card.title, e.target.value)
                      }
                    />
                  </Box>
                  <Switch
                    defaultChecked
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#10b981',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#10b981',
                      },
                    }}
                  />
                </Box>

                <Box
                  className="p-2.5 rounded-md"
                  sx={{ backgroundColor: card.exampleBgColor }}
                >
                  <Typography variant="caption" className="font-medium" sx={{ color: card.exampleTextColor }}>
                    {card.example}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Paper>


      <Paper className="p-7 mb-7 rounded-xl">
        <Typography variant="h6" className="mb-2 font-bold">
          Special Date Pricing
        </Typography>
        <Typography variant="body2" className="text-gray-600 mb-5">
          Add specific dates with custom pricing. These override all other pricing rules.
        </Typography>

        <Box className="flex flex-col gap-4">
          {specialDates.map((specialDate) => (
            <Box 
              key={specialDate.id} 
              className="grid grid-cols-[180px_1fr_1fr_50px_120px_80px_auto] gap-3 items-center"
              sx={{
                backgroundColor: '#f8f9fa',
                padding: '20px',
              }}
            >
              <Box>
                <CustomTextField
                  placeholder="Date"
                  type="date"
                  value={specialDate.date}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const updatedDates = specialDates.map(date => 
                      date.id === specialDate.id ? { ...date, date: e.target.value } : date
                    );
                    setSpecialDates(updatedDates);
                  }}
                />
              </Box>

              <Box>
                <CustomTextField
                  placeholder="Event name"
                  value={specialDate.eventName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const updatedDates = specialDates.map(date => 
                      date.id === specialDate.id ? { ...date, eventName: e.target.value } : date
                    );
                    setSpecialDates(updatedDates);
                  }}
                />
              </Box>

              <Box>
                <CustomTextField
                  placeholder="Description"
                  value={specialDate.description}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const updatedDates = specialDates.map(date => 
                      date.id === specialDate.id ? { ...date, description: e.target.value } : date
                    );
                    setSpecialDates(updatedDates);
                  }}
                />
              </Box>

              <Typography variant="body2" className="text-center font-bold text-2xl">
                +
              </Typography>

              <Box>
                <CustomTextField
                  placeholder="Percentage"
                  value={specialDate.percentage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const updatedDates = specialDates.map(date => 
                      date.id === specialDate.id ? { ...date, percentage: e.target.value } : date
                    );
                    setSpecialDates(updatedDates);
                  }}
                />
              </Box>

              <Typography variant="body2" className="text-center font-bold text-2xl">
                %
              </Typography>

              <Box>
                <CustomButton
                  variant="contained"
                  onClick={() => handleRemoveSpecialDate(specialDate.id)}
                  sx={{
                    backgroundColor: '#ef4444',
                    textTransform: 'none',
                    fontWeight: 500,
                    padding: '6px 20px',
                    minWidth: '100px',
                    '&:hover': {
                      backgroundColor: '#dc2626',
                    }
                  }}
                >
                  Remove
                </CustomButton>
              </Box>
            </Box>
          ))}
        </Box>

        <CustomButton
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddSpecialDate}
          sx={{
            backgroundColor: '#667eea',
            textTransform: 'none',
            fontWeight: 500,
            marginTop: '20px',
            padding: '8px 24px',
            '&:hover': {
              backgroundColor: '#5568d3',
            }
          }}
        >
          Add Special Date
        </CustomButton>
      </Paper>


      <Paper className="p-7 rounded-xl">
        <Typography variant="h6" className="mb-5 font-bold pb-2.5 border-b-2">Pricing Preview - Screen 1</Typography>

        <Typography variant="subtitle2" className="mb-5">Current pricing for different seat categories (Weekday, excluding taxes)</Typography>
        <Box className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5 ">
          <Card className="bg-gradient-to-r mb-2.5 from-[#667eea] to-[#764ba2] text-white rounded-xl">
            <CardContent>
              <Typography className="text-sm mb-2.5">Silver Seats</Typography>
              <Typography className="text-3xl font-bold mb-1">₹250</Typography>
              <Typography className="text-xs">45 seats • Basic comfort</Typography>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r mb-2.5 from-[#667eea] to-[#764ba2] text-white rounded-xl">
            <CardContent>
              <Typography className="text-sm mb-2.5">Silver Seats</Typography>
              <Typography className="text-3xl font-bold mb-1">₹250</Typography>
              <Typography className="text-xs">45 seats • Basic comfort</Typography>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r mb-2.5 from-[#667eea] to-[#764ba2] text-white rounded-xl">
            <CardContent>
              <Typography className="text-sm mb-2.5">Silver Seats</Typography>
              <Typography className="text-3xl font-bold mb-1">₹250</Typography>
              <Typography className="text-xs">45 seats • Basic comfort</Typography>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-r mb-2.5 from-[#667eea] to-[#764ba2] text-white rounded-xl">
            <CardContent>
              <Typography className="text-sm mb-2.5">Silver Seats</Typography>
              <Typography className="text-3xl font-bold mb-1">₹250</Typography>
              <Typography className="text-xs">45 seats • Basic comfort</Typography>
            </CardContent>
          </Card>
        </Box>
        <Box className="mt-5 flex items-center gap-2 p-3.5 rounded-lg bg-[#f8f9fa]">
          <Typography variant="body1" className="font-semibold">Note :</Typography>
          <Typography variant="caption" className=" text-xs"> Final customer price includes: Base Price + GST (18%) + Convenience Fee (₹30-50)</Typography>
        </Box>
      </Paper>


    </Box>
    </ClientAppLayout>
  )
}