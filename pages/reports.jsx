import React from "react";
import { api } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Reports() {
  const { data: bookings = [] } = useQuery({
    queryKey: ['bookings'],
    queryFn: () => base44.entities.Booking.list(),
    initialData: [],
  });

  const { data: payments = [] } = useQuery({
    queryKey: ['payments'],
    queryFn: () => base44.entities.Payment.list(),
    initialData: [],
  });

  const revenueByCountry = bookings.reduce((acc, booking) => {
    acc[booking.country] = (acc[booking.country] || 0) + 1;
    return acc;
  }, {});

  const countryData = Object.entries(revenueByCountry).map(([country, count]) => ({
    country,
    bookings: count
  })).slice(0, 6);

  const seasonalData = [
    { season: 'Winter', occupancy: 78 },
    { season: 'Spring', occupancy: 85 },
    { season: 'Summer', occupancy: 92 },
    { season: 'Fall', occupancy: 82 },
  ];

  const currencyData = [
    { name: 'USD', value: 45, color: '#AEE8E1' },
    { name: 'EUR', value: 20, color: '#C7FFF1' },
    { name: 'INR', value: 15, color: '#D4AF37' },
    { name: 'JPY', value: 12, color: '#F4E5C3' },
    { name: 'Others', value: 8, color: '#E8F4F8' },
  ];

  const handleExport = () => {
    alert("Exporting report to PDF...");
  };

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex justify-between items-center"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Reports & Analytics</h1>
            <p className="text-text/60">Performance insights and data analysis</p>
          </div>
          <Button onClick={handleExport} className="bg-accent hover:bg-accent/90 text-text">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  Bookings by Country
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={countryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#AEE8E1" opacity={0.3} />
                    <XAxis dataKey="country" stroke="#0E1E25" />
                    <YAxis stroke="#0E1E25" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                        border: '1px solid #AEE8E1',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="bookings" fill="#D4AF37" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="glass-card border-none">
              <CardHeader>
                <CardTitle>Occupancy by Season</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={seasonalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#AEE8E1" opacity={0.3} />
                    <XAxis dataKey="season" stroke="#0E1E25" />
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
                      dataKey="occupancy" 
                      stroke="#AEE8E1" 
                      strokeWidth={3}
                      dot={{ fill: '#D4AF37', r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Revenue by Currency</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={currencyData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {currencyData.map((entry, index) => (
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
    </div>
  );
}