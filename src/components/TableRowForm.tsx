import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Paper,
  Typography,
} from '@mui/material';
import { useAppDispatch } from '../store/hooks';
import { createTableRowAsync, fetchTableRowsAsync } from '../store/slices/tableRowSlice';
import { SelectorOption } from '../types/tableRow';

const TableRowForm: React.FC = () => {
  const [numberField, setNumberField] = useState<string>('');
  const [selectorField, setSelectorField] = useState<SelectorOption>(SelectorOption.OPTION_A);
  const [textField, setTextField] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<boolean>(false);
  
  const dispatch = useAppDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validation
    if (!numberField || !textField) {
      setError('All fields are required');
      return;
    }

    const numberValue = parseInt(numberField, 10);
    if (isNaN(numberValue)) {
      setError('Number field must be a valid integer');
      return;
    }

    if (textField.length > 500) {
      setError('Text field must not exceed 500 characters');
      return;
    }

    try {
      await dispatch(createTableRowAsync({
        numberField: numberValue,
        selectorField,
        textField,
      })).unwrap();

      // Clear form
      setNumberField('');
      setSelectorField(SelectorOption.OPTION_A);
      setTextField('');
      setSuccess(true);

      // Refresh table data
      dispatch(fetchTableRowsAsync());

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to create table row');
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Add New Table Row
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(false)}>
          Table row created successfully!
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Box display="flex" gap={2} alignItems="flex-start">
          <TextField
            label="Number"
            type="number"
            value={numberField}
            onChange={(e) => setNumberField(e.target.value)}
            required
            sx={{ flex: 1 }}
          />

          <FormControl sx={{ flex: 1 }} required>
            <InputLabel>Selector</InputLabel>
            <Select
              value={selectorField}
              label="Selector"
              onChange={(e) => setSelectorField(e.target.value as SelectorOption)}
            >
              <MenuItem value={SelectorOption.OPTION_A}>Option A</MenuItem>
              <MenuItem value={SelectorOption.OPTION_B}>Option B</MenuItem>
              <MenuItem value={SelectorOption.OPTION_C}>Option C</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Text"
            value={textField}
            onChange={(e) => setTextField(e.target.value)}
            required
            sx={{ flex: 2 }}
            inputProps={{ maxLength: 500 }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ height: 56 }}
          >
            Add Row
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default TableRowForm;

