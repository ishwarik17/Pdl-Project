import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '@/api/client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Edit, Package, AlertTriangle, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function InventoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState({});

  const { data: item, isLoading, refetch } = useQuery({
    queryKey: ['inventory', id],
    queryFn: () => base44.entities.Inventory.get(id),
  });

  const handleEdit = async () => {
    try {
      await fetch(`http://localhost:5000/api/inventory/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });
      setIsEditOpen(false);
      refetch();
    } catch (error) {
      alert('Failed to update inventory item');
    }
  };

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (!item) return <div className="p-8">Inventory item not found</div>;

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

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/inventory')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Inventory
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="glass-card border-none">
            <CardHeader className="flex flex-row justify-between items-start">
              <div>
                <CardTitle className="text-3xl mb-2 flex items-center gap-2">
                  <Package className="w-6 h-6 text-accent" />
                  {item.item_name}
                </CardTitle>
                <Badge className={getStatusColor(item.status)}>
                  {item.status}
                </Badge>
              </div>
              {user && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditData(item);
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
                <p className="text-sm text-text/60 mb-1">Category</p>
                <p className="font-semibold">{item.category}</p>
              </div>
              <div>
                <p className="text-sm text-text/60 mb-1">Current Quantity</p>
                <p className="text-2xl font-bold">{item.quantity} {item.unit}</p>
              </div>
              <div>
                <p className="text-sm text-text/60 mb-2">Stock Level</p>
                <Progress value={getProgressValue(item.status)} />
              </div>
              {item.min_threshold && (
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 text-yellow-700">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm">Minimum Threshold: {item.min_threshold} {item.unit}</span>
                  </div>
                </div>
              )}
              {item.supplier && (
                <div>
                  <p className="text-sm text-text/60 mb-1">Supplier</p>
                  <p className="font-medium">{item.supplier}</p>
                </div>
              )}
              {item.cost_per_unit && (
                <div>
                  <p className="text-sm text-text/60 mb-1">Cost per Unit</p>
                  <p className="font-semibold">${item.cost_per_unit}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {item.last_restocked && (
                <div>
                  <p className="text-sm text-text/60 mb-1">Last Restocked</p>
                  <p className="font-medium">
                    {new Date(item.last_restocked).toLocaleDateString()}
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
        title="Edit Inventory Item"
      >
        <div className="space-y-4">
          <div>
            <Label>Item Name</Label>
            <Input
              value={editData.item_name || ''}
              onChange={(e) => setEditData({...editData, item_name: e.target.value})}
            />
          </div>
          <div>
            <Label>Quantity</Label>
            <Input
              type="number"
              value={editData.quantity || ''}
              onChange={(e) => setEditData({...editData, quantity: e.target.value})}
            />
          </div>
          <div>
            <Label>Status</Label>
            <select
              className="w-full h-10 rounded-md border border-primary/30 px-3"
              value={editData.status || ''}
              onChange={(e) => setEditData({...editData, status: e.target.value})}
            >
              <option value="Sufficient">Sufficient</option>
              <option value="Stable">Stable</option>
              <option value="Low">Low</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
          <Button onClick={handleEdit} className="w-full">Save Changes</Button>
        </div>
      </Modal>
    </div>
  );
}


