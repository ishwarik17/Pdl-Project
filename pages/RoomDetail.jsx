import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '@/api/client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Edit, Wifi, Waves, Sparkles, Coffee, Users, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function RoomDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState({});

  const { data: room, isLoading, refetch } = useQuery({
    queryKey: ['room', id],
    queryFn: () => base44.entities.Room.get(id),
  });

  const handleEdit = async () => {
    try {
      await fetch(`http://localhost:5000/api/room/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });
      setIsEditOpen(false);
      refetch();
    } catch (error) {
      alert('Failed to update room');
    }
  };

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!room) return <div className="p-8">Room not found</div>;

  const getStatusColor = (status) => {
    switch(status) {
      case 'Available': return 'bg-green-100 text-green-700';
      case 'Booked': return 'bg-blue-100 text-blue-700';
      case 'Maintenance': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/rooms')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Rooms
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="glass-card border-none overflow-hidden">
            <div className="relative h-96">
              <img
                src={room.image_url || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"}
                alt={room.name}
                className="w-full h-full object-cover"
              />
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="glass-card border-none">
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle className="text-3xl mb-2">{room.name}</CardTitle>
                  <Badge className={getStatusColor(room.status)}>
                    {room.status}
                  </Badge>
                </div>
                {user && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditData(room);
                      setIsEditOpen(true);
                    }}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-text/60 mb-1">Type</p>
                  <p className="font-semibold">{room.type}</p>
                </div>
                <div>
                  <p className="text-sm text-text/60 mb-1">Price per Night</p>
                  <p className="text-2xl font-bold text-accent flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    {room.price}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text/60 mb-1">Capacity</p>
                  <p className="font-semibold flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {room.capacity} guests
                  </p>
                </div>
                {room.description && (
                  <div>
                    <p className="text-sm text-text/60 mb-1">Description</p>
                    <p className="text-text/80">{room.description}</p>
                  </div>
                )}
                {room.amenities && room.amenities.length > 0 && (
                  <div>
                    <p className="text-sm text-text/60 mb-2">Amenities</p>
                    <div className="flex flex-wrap gap-2">
                      {room.amenities.map((amenity, idx) => (
                        <Badge key={idx} className="bg-primary/20 text-text">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      <Modal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Room"
      >
        <div className="space-y-4">
          <div>
            <Label>Room Name</Label>
            <Input
              value={editData.name || ''}
              onChange={(e) => setEditData({...editData, name: e.target.value})}
            />
          </div>
          <div>
            <Label>Type</Label>
            <Input
              value={editData.type || ''}
              onChange={(e) => setEditData({...editData, type: e.target.value})}
            />
          </div>
          <div>
            <Label>Price</Label>
            <Input
              type="number"
              value={editData.price || ''}
              onChange={(e) => setEditData({...editData, price: e.target.value})}
            />
          </div>
          <div>
            <Label>Status</Label>
            <select
              className="w-full h-10 rounded-md border border-primary/30 px-3"
              value={editData.status || ''}
              onChange={(e) => setEditData({...editData, status: e.target.value})}
            >
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={editData.description || ''}
              onChange={(e) => setEditData({...editData, description: e.target.value})}
            />
          </div>
          <Button onClick={handleEdit} className="w-full">Save Changes</Button>
        </div>
      </Modal>
    </div>
  );
}


