import React from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Customers() {
  const navigate = useNavigate();
  const { data: customers = [], isLoading } = useQuery({
    queryKey: ['customers'],
    queryFn: () => api.entities.Customer.list('-total_spent'),
    initialData: [],
  });

  const getMembershipColor = (membership) => {
    switch(membership) {
      case 'Platinum': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'Gold': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Silver': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-blue-100 text-blue-700 border-blue-300';
    }
  };

  if (isLoading) {
    return <div className="p-8">Loading customers...</div>;
  }

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Customer Management</h1>
          <p className="text-text/60">View guest profiles and loyalty information</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer, index) => (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="glass-card border-none hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/customers/${customer.id}`)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{customer.full_name}</CardTitle>
                      <p className="text-sm text-text/60 mt-1">{customer.nationality}</p>
                    </div>
                    <Badge className={`${getMembershipColor(customer.membership)} border`}>
                      {customer.membership}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-accent" />
                      <span className="text-sm">Total Stays</span>
                    </div>
                    <span className="font-bold">{customer.total_stays || 0}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-accent" />
                      <span className="text-sm">Total Spent</span>
                    </div>
                    <span className="font-bold">
                      {customer.currency} {customer.total_spent?.toLocaleString() || 0}
                    </span>
                  </div>

                  {customer.email && (
                    <div className="text-xs text-text/60 pt-2 border-t border-primary/20">
                      <p>Email: {customer.email}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}