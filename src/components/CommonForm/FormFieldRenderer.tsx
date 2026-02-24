
"use client";

import { fontSizes, colors } from '@/config/themeConfig';

import { 
  TextField, 
  MenuItem, 
  Switch, 
  FormControlLabel,
  Select,
  FormControl,
  OutlinedInput,
} from "@mui/material";
import { FormField } from "./types";

interface Props {
  field: FormField;
  value: any;
  onChange: (name: string, value: any) => void;
}

export default function FormFieldRenderer({ field, value, onChange }: Props) {
  const commonStyles = {
    container: {
      borderRadius: '8px',
      backgroundColor: 'white',
      transition: 'all 0.2s ease',
      '& fieldset': {
        borderColor: '#e8e8ef !important',
        borderWidth: '1px !important',
      },
      '&:hover fieldset': {
        borderColor: '#c1c1e0 !important',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#5b68e8 !important',
        boxShadow: '0 0 0 3px rgba(91, 104, 232, 0.1) !important',
        borderWidth: '1px !important',
      },
    },
    input: {
      fontSize: fontSizes.formFieldInput,
      padding: '10px 14px !important',
      color: '#2d3436',
      fontFamily: "'Outfit', sans-serif !important",
      borderRadius: '8px !important',
      height: 'auto',
    }
  };

  switch (field.type) {
    case "select":
      return (
        <FormControl fullWidth size="small">
          <Select
            value={value || ""}
            displayEmpty
            onChange={(e) => onChange(field.name, e.target.value)}
            input={
              <OutlinedInput 
                sx={{
                  ...commonStyles.container,
                  borderRadius: '8px !important',
                }}
              />
            }
            inputProps={{
              style: {
                padding: '10px 14px',
                borderRadius: '8px',
              }
            }}
            sx={{
              borderRadius: '8px !important',
              '& .MuiOutlinedInput-root': {
                ...commonStyles.container,
                borderRadius: '8px !important',
              },
              '& .MuiSelect-select': {
                ...commonStyles.input,
                padding: '10px 14px !important',
                display: 'flex',
                alignItems: 'center',
              },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  borderRadius: '8px !important',
                  marginTop: '4px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  '& .MuiMenuItem-root': {
                    fontSize: fontSizes.formFieldInput,
                    fontFamily: "'Outfit', sans-serif",
                    padding: '10px 14px',
                    minHeight: 'auto',
                    '&:hover': {
                      backgroundColor: 'rgba(91, 104, 232, 0.08)',
                    },
                  },
                }
              }
            }}
          >
            <MenuItem 
              value="" 
              disabled 
              sx={{ 
                color: '#999999', 
                fontSize: fontSizes.formFieldInput,
                fontFamily: "'Outfit', sans-serif",
                fontStyle: 'italic',
              }}
            >
              {field.placeholder || "Select..."}
            </MenuItem>
            {field.options?.map((opt) => (
              <MenuItem 
                key={opt.value} 
                value={opt.value}
                sx={{ 
                  fontSize: fontSizes.formFieldInput,
                  fontFamily: "'Outfit', sans-serif",
                  padding: '10px 14px',
                }}
              >
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case "textarea":
      return (
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          multiline
          rows={2}
          value={value || ""}
          onChange={(e) => onChange(field.name, e.target.value)}
          placeholder={field.placeholder || ""}
          className="font-outfit"
          sx={{
            '& .MuiOutlinedInput-root': {
              ...commonStyles.container,
              borderRadius: '8px !important',
            },
            '& .MuiInputBase-input': {
              ...commonStyles.input,
            },
            '& .MuiInputBase-root.MuiInputBase-multiline': {
              padding: 0,
            }
          }}
        />
      );

    case "switch":
      return (
        <FormControlLabel
          control={
            <Switch
              checked={!!value}
              onChange={(e) => onChange(field.name, e.target.checked)}
              size="medium"
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': {
                  color: '#5b68e8',
                },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                  backgroundColor: '#5b68e8',
                },
              }}
            />
          }
          label={field.label}
          sx={{ 
            marginLeft: 0,
            marginRight: 0,
            '& .MuiFormControlLabel-label': {
              fontSize: fontSizes.formFieldInput,
              color: '#2d3436',
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
            }
          }}
        />
      );

    default:
      return (
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          type={field.type}
          value={value || ""}
          onChange={(e) => onChange(field.name, e.target.value)}
          placeholder={field.placeholder || ""}
          className="font-outfit"
          sx={{
            '& .MuiOutlinedInput-root': {
              ...commonStyles.container,
              borderRadius: '8px !important',
            },
            '& .MuiInputBase-input': {
              ...commonStyles.input,
            },
          }}
        />
      );
  }
}
