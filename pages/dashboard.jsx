import React from "react";
import { api } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, Star } from "lucide-react";
import { LineChart, Line, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from "../components/dashboard/statcard";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: bookings = [] } = useQuery({
    queryKey: ['bookings'],
    queryFn: () => api.entities.Booking.list(),
    initialData: [],
  });

  const { data: rooms = [] } = useQuery({
    queryKey: ['rooms'],
    queryFn: () => api.entities.Room.list(),
    initialData: [],
  });

  const { data: payments = [] } = useQuery({
    queryKey: ['payments'],
    queryFn: () => api.entities.Payment.list(),
    initialData: [],
  });

  const { data: feedback = [] } = useQuery({
    queryKey: ['feedback'],
    queryFn: () => api.entities.Feedback.list(),
    initialData: [],
  });

  const totalGuests = bookings.filter(b => b.status === "Checked-In" || b.status === "Confirmed").length;
  const occupancyRate = rooms.length > 0 ? ((rooms.filter(r => r.status === "Booked").length / rooms.length) * 100).toFixed(0) : 0;
  const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const avgRating = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1) : 0;

  const monthlyData = [
    { month: 'Jan', revenue: 65000 },
    { month: 'Feb', revenue: 72000 },
    { month: 'Mar', revenue: 68000 },
    { month: 'Apr', revenue: 74500 },
    { month: 'May', revenue: 78000 },
    { month: 'Jun', revenue: 82000 },
  ];

  const roomTypeData = [
    { name: 'Villa', value: 35, color: '#AEE8E1' },
    { name: 'Suite', value: 25, color: '#C7FFF1' },
    { name: 'Deluxe', value: 30, color: '#D4AF37' },
    { name: 'Garden View', value: 10, color: '#F4E5C3' },
  ];

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Dashboard</h1>
          <p className="text-text/60">Welcome to Hotel KAI Management</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Occupancy Rate" 
            value={`${occupancyRate}%`}
            icon={TrendingUp}
            trend="+12% this month"
            delay={0}
          />
          <StatCard 
            title="Total Guests" 
            value={totalGuests}
            icon={Users}
            trend="+8% this week"
            delay={0.1}
          />
          <StatCard 
            title="Monthly Revenue" 
            value={`$${totalRevenue.toLocaleString()}`}
            icon={DollarSign}
            trend="+15% vs last month"
            delay={0.2}
          />
          <StatCard 
            title="Satisfaction" 
            value={`${avgRating}/5`}
            icon={Star}
            trend="Excellent"
            delay={0.3}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-accent" />
                  Revenue Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#AEE8E1" opacity={0.3} />
                    <XAxis dataKey="month" stroke="#0E1E25" />
                    <YAxis stroke="#0E1E25" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                        border: '1px solid #AEE8E1',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#D4AF37" 
                      strokeWidth={3}
                      dot={{ fill: '#D4AF37', r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle>Room Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={roomTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {roomTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bookings.slice(0, 5).map((booking, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                    <div>
                      <p className="font-semibold">{booking.guest_name}</p>
                      <p className="text-sm text-text/60">{booking.room_name} • {booking.country}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                      booking.status === 'Checked-In' ? 'bg-blue-100 text-blue-700' :
                      booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}