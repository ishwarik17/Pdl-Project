import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function StatCard({ title, value, icon: Icon, trend, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="glass-card border-none hover:shadow-2xl transition-all duration-300 group">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-xl group-hover:scale-110 transition-transform duration-300">
              {Icon && <Icon className="w-6 h-6 text-accent" strokeWidth={1.5} />}
            </div>
            {trend && (
              <span className="text-xs text-green-600 font-medium">{trend}</span>
            )}
          </div>
          <h3 className="text-sm font-medium text-text/60 mb-2">{title}</h3>
          <p className="text-3xl font-bold text-text">{value}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}