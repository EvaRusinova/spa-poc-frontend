import React from 'react';
import { Container, Box, Typography, Button, AppBar, Toolbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import { clearAuthCredentials } from '../api/axiosConfig';
import TableRowForm from '../components/TableRowForm';
import TableRowGrid from '../components/TableRowGrid';

const MainPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    clearAuthCredentials();
    navigate('/login');
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            SPA POC - Table Management
          </Typography>
          <Typography variant="body1" sx={{ mr: 2 }}>
            Welcome, {user?.username} ({user?.roles.join(', ')})
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <Box mb={4}>
          <Typography variant="h4" gutterBottom>
            Table Row Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Add new rows using the form below and view/edit existing rows in the table.
          </Typography>
        </Box>

        <TableRowForm />
        <TableRowGrid />
      </Container>
    </>
  );
};

export default MainPage;

