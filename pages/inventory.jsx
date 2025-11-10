import React from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Package, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function Inventory() {
  const navigate = useNavigate();
  const { data: inventory = [], isLoading } = useQuery({
    queryKey: ['inventory'],
    queryFn: () => api.entities.Inventory.list(),
    initialData: [],
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Sufficient': return 'bg-green-100 text-green-700';
      case 'Stable': return 'bg-blue-100 text-blue-700';
      case 'Low': return 'bg-yellow-100 text-yellow-700';
      case 'Critical': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getProgressValue = (status) => {
    switch(status) {
      case 'Sufficient': return 85;
      case 'Stable': return 70;
      case 'Low': return 40;
      case 'Critical': return 15;
      default: return 50;
    }
  };

  if (isLoading) {
    return <div className="p-8">Loading inventory...</div>;
  }

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Inventory Management</h1>
          <p className="text-text/60">Track supplies and manage stock levels</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inventory.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="glass-card border-none hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/inventory/${item.id}`)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/20 rounded-lg">
                        <Package className="w-5 h-5 text-accent" />
                      </div>
                      <CardTitle className="text-lg">{item.item_name}</CardTitle>
                    </div>
                    {item.status === 'Critical' && (
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold">{item.quantity}</span>
                    <span className="text-sm text-text/60">{item.unit}</span>
                  </div>

                  <Progress value={getProgressValue(item.status)} className="h-2" />

                  <div className="flex justify-between items-center">
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                    {item.category && (
                      <span className="text-xs text-text/60">{item.category}</span>
                    )}
                  </div>

                  {item.supplier && (
                    <div className="pt-3 border-t border-primary/20">
                      <p className="text-xs text-text/60">Supplier</p>
                      <p className="text-sm font-medium">{item.supplier}</p>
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