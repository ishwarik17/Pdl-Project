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
import { ArrowLeft, Edit, Users, TrendingUp, Mail, Phone, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState({});

  const { data: customer, isLoading, refetch } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => base44.entities.Customer.get(id),
  });

  const handleEdit = async () => {
    try {
      await fetch(`http://localhost:5000/api/customer/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });
      setIsEditOpen(false);
      refetch();
    } catch (error) {
      alert('Failed to update customer');
    }
  };

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!customer) return <div className="p-8">Customer not found</div>;

  const getMembershipColor = (membership) => {
    switch(membership) {
      case 'Platinum': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'Gold': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Silver': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-blue-100 text-blue-700 border-blue-300';
    }
  };

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/customers')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Customers
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="glass-card border-none">
            <CardHeader className="flex flex-row justify-between items-start">
              <div>
                <CardTitle className="text-3xl mb-2">{customer.full_name}</CardTitle>
                <Badge className={getMembershipColor(customer.membership)}>
                  <Award className="w-3 h-3 mr-1" />
                  {customer.membership}
                </Badge>
              </div>
              {user && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditData(customer);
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
                <p className="text-sm text-text/60 mb-1">Nationality</p>
                <p className="font-semibold">{customer.nationality}</p>
              </div>
              {customer.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent" />
                  <p>{customer.email}</p>
                </div>
              )}
              {customer.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" />
                  <p>{customer.phone}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Loyalty Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-accent" />
                    <span>Total Stays</span>
                  </div>
                  <span className="text-2xl font-bold">{customer.total_stays || 0}</span>
                </div>
              </div>
              <div className="p-4 bg-secondary/10 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent" />
                    <span>Total Spent</span>
                  </div>
                  <span className="text-2xl font-bold">
                    {customer.currency} {customer.total_spent?.toLocaleString() || 0}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Modal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Edit Customer"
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
            <Label>Phone</Label>
            <Input
              value={editData.phone || ''}
              onChange={(e) => setEditData({...editData, phone: e.target.value})}
            />
          </div>
          <div>
            <Label>Membership</Label>
            <select
              className="w-full h-10 rounded-md border border-primary/30 px-3"
              value={editData.membership || ''}
              onChange={(e) => setEditData({...editData, membership: e.target.value})}
            >
              <option value="Regular">Regular</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>
          <Button onClick={handleEdit} className="w-full">Save Changes</Button>
        </div>
      </Modal>
    </div>
  );
}


