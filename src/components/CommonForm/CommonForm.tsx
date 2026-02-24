// CommonForm.tsx
"use client";

import { fontSizes, colors } from '@/config/themeConfig';

import {
  Modal,
  Typography,
  IconButton,
  Paper,
  Box,
  Button,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState, useEffect } from "react";
import { CommonFormProps } from "./types";
import FormFieldRenderer from "./FormFieldRenderer";

export default function CommonForm({
  open,
  title,
  fields,
  onClose,
  onSubmit,
  initialValues = {},
  submitButtonText = "Save",
  cancelButtonText = "Cancel",
}: CommonFormProps) {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (open) {
      setFormData(initialValues);
    }
  }, [open, initialValues]);

  const handleChange = (name: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
    setFormData({});
  };

  const handleClose = () => {
    onClose();
    setFormData({});
  };

  // Create layout array that respects textarea fields taking full width
  const createLayout = () => {
    const layout = [];
    let i = 0;
    
    while (i < fields.length) {
      const currentField = fields[i];
      
      // If current field is textarea, it takes full width
      if (currentField.type === 'textarea') {
        layout.push({
          type: 'full',
          fields: [currentField]
        });
        i++;
      } else {
        // Group non-textarea fields in pairs
        const pair = [];
        while (pair.length < 2 && i < fields.length) {
          if (fields[i].type !== 'textarea') {
            pair.push(fields[i]);
            i++;
          } else {
            break; // Stop when we hit a textarea
          }
        }
        if (pair.length > 0) {
          layout.push({
            type: 'pair',
            fields: pair
          });
        }
      }
    }
    
    return layout;
  };

  const layout = createLayout();

  return (
    <Modal
      open={open}
      onClose={handleClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
      BackdropProps={{
        sx: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
      }}
    >
      <Paper
        sx={{
          bgcolor: 'white',
          borderRadius: 3,
          width: 650,
          maxWidth: '95vw',
          maxHeight: '85vh',
          overflow: 'hidden',
          boxShadow: 24,
        }}
      >
        {/* Fixed Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 3,
            pb: 2,
            borderBottom: 1,
            borderColor: 'grey.200',
            bgcolor: 'white',
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
        >
          <Typography
            sx={{
         
              fontWeight: 600,
              fontSize: fontSizes.modalTitle,
              color: 'grey.800',
            }}
          >
            {title}
          </Typography>
          <IconButton
            onClick={handleClose}
            sx={{
              color: 'grey.500',
              '&:hover': {
                bgcolor: 'grey.100',
                color: 'grey.700',
              },
              transition: 'all 0.2s',
              borderRadius: 1,
              p: 1,
            }}
            size="small"
          >
            <CloseIcon sx={{ fontSize: fontSizes.modalCloseIcon }} />
          </IconButton>
        </Box>

        {/* Scrollable Form Content */}
        <Box
          sx={{
            p: 3,
            overflowY: 'auto',
            maxHeight: 'calc(85vh - 140px)',
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: 'grey.50',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'grey.300',
              borderRadius: '4px',
            },
            '&:hover::-webkit-scrollbar-thumb': {
              backgroundColor: 'grey.400',
            },
          }}
        >
          <Stack spacing={3}>
            {layout.map((row, rowIndex) => (
              <Box
                key={rowIndex}
                sx={{
                  width: '100%',
                  display: 'flex',
                  gap: row.type === 'full' ? 0 : 2,
                  flexDirection: 'row',
                }}
              >
                {row.type === 'full' ? (
                  // Full width field (textarea)
                  <Box sx={{ width: '100%' }}>
                    <Typography
                      sx={{
              
                        fontWeight: 600,
                        fontSize: fontSizes.formButton,
                        color: 'grey.600',
                        mb: 1,
                        display: 'block',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                      component="div"
                    >
                      {row.fields[0].label}
                      {row.fields[0].required && (
                        <Typography
                          component="span"
                          sx={{ color: 'error.main', ml: 0.5 }}
                        >
                          *
                        </Typography>
                      )}
                    </Typography>
                    <FormFieldRenderer
                      field={row.fields[0]}
                      value={formData[row.fields[0].name]}
                      onChange={handleChange}
                    />
                  </Box>
                ) : (
                  // Pair of fields
                  row.fields.map((field) => (
                    <Box key={field.name} sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        sx={{
                    
                          fontWeight: 600,
                          fontSize: fontSizes.formButton,
                          color: 'grey.600',
                          mb: 1,
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        component="div"
                      >
                        {field.label}
                        {field.required && (
                          <Typography
                            component="span"
                            sx={{ color: 'error.main', ml: 0.5 }}
                          >
                            *
                          </Typography>
                        )}
                      </Typography>
                      <FormFieldRenderer
                        field={field}
                        value={formData[field.name]}
                        onChange={handleChange}
                      />
                    </Box>
                  ))
                )}
                {/* If odd number of fields in pair, add empty box */}
                {row.type === 'pair' && row.fields.length === 1 && (
                  <Box sx={{ flex: 1 }} />
                )}
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Fixed Footer */}
        <Box
          sx={{
            position: 'sticky',
            bottom: 0,
            zIndex: 10,
            bgcolor: 'white',
            borderTop: 1,
            borderColor: 'grey.200',
            p: 3,
            pt: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 1.5,
            }}
          >
            <Button
              variant="outlined"
              onClick={handleClose}
              sx={{
             
                fontWeight: 600,
                fontSize: fontSizes.formButton,
                px: 2,
                py: 1,
                minWidth: 80,
                height: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: 'grey.300',
                color: 'grey.600',
                '&:hover': {
                  borderColor: 'grey.400',
                  bgcolor: 'grey.50',
                  color: 'grey.700',
                },
                transition: 'all 0.2s',
                borderRadius: 1.5,
                textTransform: 'none',
                boxShadow: 1,
              }}
            >
              {cancelButtonText}
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                borderRadius: 1.5,
                px: 2,
                py: 1,
                minWidth: 80,
                height: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                color: 'white',
                bgcolor: '#5b68e8',
                '&:hover': {
                  opacity: 0.9,
                  bgcolor: '#5b68e8',
                },
                transition: 'all 0.2s',
               
                fontWeight: 600,
                fontSize: fontSizes.formButton,
                textTransform: 'none',
                boxShadow: 1,
              }}
            >
              {submitButtonText}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Modal>
  );
}