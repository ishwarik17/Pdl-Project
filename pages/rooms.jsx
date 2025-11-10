import React from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wifi, Waves, Sparkles, Coffee, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Rooms() {
  const navigate = useNavigate();
  const { data: rooms = [], isLoading } = useQuery({
    queryKey: ['rooms'],
    queryFn: () => api.entities.Room.list(),
    initialData: [],
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Available': return 'bg-green-100 text-green-700 border-green-200';
      case 'Booked': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Maintenance': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const amenityIcons = {
    'WiFi': Wifi,
    'Ocean View': Waves,
    'Spa': Sparkles,
    'Coffee': Coffee,
    'Capacity': Users
  };

  if (isLoading) {
    return <div className="p-8">Loading rooms...</div>;
  }

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Room Management</h1>
          <p className="text-text/60">Manage all accommodations at Hotel KAI</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="glass-card border-none overflow-hidden group hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => navigate(`/rooms/${room.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={room.image_url || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80"}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={`${getStatusColor(room.status)} border`}>
                      {room.status}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="flex justify-between items-start">
                    <span>{room.name}</span>
                    <span className="text-accent font-bold">${room.price}/night</span>
                  </CardTitle>
                  <p className="text-sm text-text/60">{room.type}</p>
                </CardHeader>
                
                <CardContent>
                  {room.description && (
                    <p className="text-sm text-text/70 mb-4">{room.description}</p>
                  )}
                  
                  {room.amenities && room.amenities.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {room.amenities.map((amenity, idx) => {
                        const Icon = amenityIcons[amenity] || Sparkles;
                        return (
                          <div key={idx} className="flex items-center gap-1 text-xs bg-primary/20 px-2 py-1 rounded-full">
                            <Icon className="w-3 h-3" />
                            <span>{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  {room.capacity && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-text/60">
                      <Users className="w-4 h-4" />
                      <span>Max {room.capacity} guests</span>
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