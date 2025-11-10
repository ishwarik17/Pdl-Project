import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '@/api/client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Edit, UsersRound, Mail, Phone, MapPin, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function StaffDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState({});

  const { data: staffMember, isLoading, refetch } = useQuery({
    queryKey: ['staff', id],
    queryFn: () => base44.entities.Staff.get(id),
  });

  const handleEdit = async () => {
    try {
      await fetch(`http://localhost:5000/api/staff/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });
      setIsEditOpen(false);
      refetch();
    } catch (error) {
      alert('Failed to update staff member');
    }
  };

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!staffMember) return <div className="p-8">Staff member not found</div>;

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

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/staff')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Staff
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="glass-card border-none">
            <CardHeader className="flex flex-row justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">
                    {staffMember.full_name?.charAt(0)}
                  </span>
                </div>
                <div>
                  <CardTitle className="text-3xl mb-2">{staffMember.full_name}</CardTitle>
                  <Badge className={getDepartmentColor(staffMember.department)}>
                    {staffMember.department}
                  </Badge>
                </div>
              </div>
              {user && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditData(staffMember);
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
                <p className="text-sm text-text/60 mb-1 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Role
                </p>
                <p className="font-semibold">{staffMember.role}</p>
              </div>
              <div>
                <p className="text-sm text-text/60 mb-1 flex items-center gap-2">
                  <UsersRound className="w-4 h-4" />
                  Nationality
                </p>
                <p className="font-semibold">{staffMember.nationality}</p>
              </div>
              {staffMember.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  <p>{staffMember.location}</p>
                </div>
              )}
              {staffMember.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent" />
                  <p>{staffMember.email}</p>
                </div>
              )}
              {staffMember.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" />
                  <p>{staffMember.phone}</p>
                </div>
              )}
              {staffMember.hire_date && (
                <div>
                  <p className="text-sm text-text/60 mb-1">Hire Date</p>
                  <p className="font-medium">
                    {new Date(staffMember.hire_date).toLocaleDateString()}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Modal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Staff Member"
      >
        <div className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input
              value={editData.full_name || ''}
              onChange={(e) => setEditData({...editData, full_name: e.target.value})}
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              value={editData.email || ''}
              onChange={(e) => setEditData({...editData, email: e.target.value})}
            />
          </div>
          <div>
            <Label>Role</Label>
            <Input
              value={editData.role || ''}
              onChange={(e) => setEditData({...editData, role: e.target.value})}
            />
          </div>
          <div>
            <Label>Department</Label>
            <Input
              value={editData.department || ''}
              onChange={(e) => setEditData({...editData, department: e.target.value})}
            />
          </div>
          <Button onClick={handleEdit} className="w-full">Save Changes</Button>
        </div>
      </Modal>
    </div>
  );
}


