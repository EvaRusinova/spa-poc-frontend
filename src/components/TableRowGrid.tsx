import React, { useEffect, useState } from 'react';
import {
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow as MuiTableRow,
  Paper,
  CircularProgress
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTableRowsAsync, deleteTableRowAsync, updateTableRowAsync } from '../store/slices/tableRowSlice';
import { TableRow, SelectorOption } from '../types/tableRow';

const TableRowGrid: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.tableRows);
  const { user } = useAppSelector((state) => state.auth);
  
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<TableRow | null>(null);
  const [editNumberField, setEditNumberField] = useState<string>('');
  const [editSelectorField, setEditSelectorField] = useState<SelectorOption>(SelectorOption.OPTION_A);
  const [editTextField, setEditTextField] = useState<string>('');

  const isAdmin = user?.roles.includes('ADMIN');

  useEffect(() => {
    console.log('📊 TableRowGrid mounted - fetching data...');
    dispatch(fetchTableRowsAsync());
  }, [dispatch]);

  useEffect(() => {
    console.log('📦 Table data updated:', data);
    console.log('⏳ Loading:', loading);
    console.log('👤 User:', user);
    console.log('🔐 Is Admin:', isAdmin);
  }, [data, loading, user, isAdmin]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this row?')) {
      await dispatch(deleteTableRowAsync(id));
      dispatch(fetchTableRowsAsync());
    }
  };

  const handleEdit = (row: TableRow) => {
    setEditingRow(row);
    setEditNumberField(row.numberField.toString());
    setEditSelectorField(
      row.selectorField === 'Option A' ? SelectorOption.OPTION_A :
      row.selectorField === 'Option B' ? SelectorOption.OPTION_B :
      SelectorOption.OPTION_C
    );
    setEditTextField(row.textField);
    setEditDialogOpen(true);
  };

  const handleEditSubmit = async () => {
    if (!editingRow) return;

    await dispatch(updateTableRowAsync({
      id: editingRow.id,
      data: {
        numberField: parseInt(editNumberField, 10),
        selectorField: editSelectorField,
        textField: editTextField,
        version: editingRow.version,
      }
    }));

    setEditDialogOpen(false);
    dispatch(fetchTableRowsAsync());
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  // Ensure data is always an array
  const rows = Array.isArray(data) ? data : [];

  return (
    <>
      <Box sx={{ mt: 4, mb: 2 }}>
        <Typography variant="h5" gutterBottom>
          Table Rows ({rows.length} rows)
        </Typography>
        {loading && (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        )}
        {!loading && rows.length === 0 && (
          <Typography color="text.secondary">No rows found. Create your first row above!</Typography>
        )}
      </Box>

      {!loading && rows.length > 0 && (
        <TableContainer component={Paper} sx={{ mb: 4 }}>
          <Table>
            <TableHead>
              <MuiTableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Number</strong></TableCell>
                <TableCell><strong>Selector</strong></TableCell>
                <TableCell><strong>Text</strong></TableCell>
                <TableCell><strong>Created At</strong></TableCell>
                <TableCell><strong>Updated At</strong></TableCell>
                {isAdmin && <TableCell align="center"><strong>Actions</strong></TableCell>}
              </MuiTableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <MuiTableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.numberField}</TableCell>
                  <TableCell>{row.selectorField}</TableCell>
                  <TableCell>{row.textField}</TableCell>
                  <TableCell>{formatDate(row.createdAt)}</TableCell>
                  <TableCell>{formatDate(row.updatedAt)}</TableCell>
                  {isAdmin && (
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEdit(row)}
                        title="Edit"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(row.id)}
                        title="Delete"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  )}
                </MuiTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Table Row</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              label="Number"
              type="number"
              value={editNumberField}
              onChange={(e) => setEditNumberField(e.target.value)}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Selector</InputLabel>
              <Select
                value={editSelectorField}
                label="Selector"
                onChange={(e) => setEditSelectorField(e.target.value as SelectorOption)}
              >
                <MenuItem value={SelectorOption.OPTION_A}>Option A</MenuItem>
                <MenuItem value={SelectorOption.OPTION_B}>Option B</MenuItem>
                <MenuItem value={SelectorOption.OPTION_C}>Option C</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Text"
              value={editTextField}
              onChange={(e) => setEditTextField(e.target.value)}
              fullWidth
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleEditSubmit} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TableRowGrid;

