import React from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UsersRound, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Staff() {
  const navigate = useNavigate();
  const { data: staff = [], isLoading } = useQuery({
    queryKey: ['staff'],
    queryFn: () => api.entities.Staff.list(),
    initialData: [],
  });

  const getDepartmentColor = (department) => {
    const colors = {
      'Front Desk': 'bg-blue-100 text-blue-700',
      'Guest Relations': 'bg-purple-100 text-purple-700',
      'Culinary': 'bg-orange-100 text-orange-700',
      'Spa & Wellness': 'bg-green-100 text-green-700',
      'Maintenance': 'bg-gray-100 text-gray-700',
      'Housekeeping': 'bg-pink-100 text-pink-700',
      'Management': 'bg-yellow-100 text-yellow-700',
    };
    return colors[department] || 'bg-gray-100 text-gray-700';
  };

  if (isLoading) {
    return <div className="p-8">Loading staff...</div>;
  }

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Staff Management</h1>
          <p className="text-text/60">Our global team of hospitality professionals</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="glass-card border-none hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/staff/${member.id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {member.full_name?.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{member.full_name}</CardTitle>
                        <p className="text-sm text-text/60">{member.role}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {member.department && (
                    <Badge className={getDepartmentColor(member.department)}>
                      {member.department}
                    </Badge>
                  )}
                  
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-sm text-text/70">
                      <UsersRound className="w-4 h-4 text-accent" />
                      <span>{member.nationality}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-text/70">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>{member.location}</span>
                    </div>

                    {member.email && (
                      <div className="flex items-center gap-2 text-sm text-text/70">
                        <Mail className="w-4 h-4 text-accent" />
                        <span className="truncate">{member.email}</span>
                      </div>
                    )}

                    {member.phone && (
                      <div className="flex items-center gap-2 text-sm text-text/70">
                        <Phone className="w-4 h-4 text-accent" />
                        <span>{member.phone}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}