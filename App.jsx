import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SettingsProvider } from './contexts/SettingsContext';
import Layout from './layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/home';
import Dashboard from './pages/dashboard';
import Rooms from './pages/rooms';
import RoomDetail from './pages/RoomDetail';
import Bookings from './pages/bookings';
import Customers from './pages/customer';
import CustomerDetail from './pages/CustomerDetail';
import Staff from './pages/staff';
import StaffDetail from './pages/StaffDetail';
import Inventory from './pages/inventory';
import InventoryDetail from './pages/InventoryDetail';
import Reports from './pages/reports';
import Payments from './pages/payments';
import Feedback from './pages/feedback';
import Settings from './pages/settings';
import AdminProfile from './pages/AdminProfile';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SettingsProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/*"
                element={
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/home" element={<Home />} />
                      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                      <Route path="/rooms" element={<Rooms />} />
                      <Route path="/rooms/:id" element={<RoomDetail />} />
                      <Route path="/bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
                      <Route path="/customers" element={<Customers />} />
                      <Route path="/customers/:id" element={<CustomerDetail />} />
                      <Route path="/staff" element={<Staff />} />
                      <Route path="/staff/:id" element={<StaffDetail />} />
                      <Route path="/inventory" element={<Inventory />} />
                      <Route path="/inventory/:id" element={<InventoryDetail />} />
                      <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
                      <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
                      <Route path="/feedback" element={<Feedback />} />
                      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                      <Route path="/admin/profile" element={<ProtectedRoute><AdminProfile /></ProtectedRoute>} />
                    </Routes>
                  </Layout>
                }
              />
            </Routes>
          </BrowserRouter>
        </SettingsProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

