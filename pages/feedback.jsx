import React, { useState } from "react";
import { api } from "@/api/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, MessageSquare, Reply } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

export default function Feedback() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [responseModal, setResponseModal] = useState({ open: false, feedbackId: null, response: '' });

  const { data: feedback = [], isLoading } = useQuery({
    queryKey: ['feedback'],
    queryFn: () => base44.entities.Feedback.list('-created_date'),
    initialData: [],
  });

  const handleResponse = async () => {
    try {
      await fetch(`http://localhost:5000/api/feedback/${responseModal.feedbackId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ response: responseModal.response }),
      });
      setResponseModal({ open: false, feedbackId: null, response: '' });
      queryClient.invalidateQueries(['feedback']);
    } catch (error) {
      alert('Failed to add response');
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-accent text-accent' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  if (isLoading) {
    return <div className="p-8">Loading feedback...</div>;
  }

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-2">Guest Feedback</h1>
          <p className="text-text/60">Reviews and testimonials from our guests</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {feedback.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card border-none hover:shadow-2xl transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-accent" />
                        {item.guest_name}
                      </CardTitle>
                      <p className="text-sm text-text/60 mt-1">{item.country}</p>
                    </div>
                    {renderStars(item.rating)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-text/80 italic">"{item.comment}"</p>
                  
                  {item.category && (
                    <Badge className="bg-primary/20 text-text border-primary/30">
                      {item.category}
                    </Badge>
                  )}

                  {item.response ? (
                    <div className="mt-4 p-3 bg-secondary/20 rounded-lg">
                      <p className="text-xs font-semibold text-text/60 mb-1">Hotel Response:</p>
                      <p className="text-sm text-text/70">{item.response}</p>
                    </div>
                  ) : user && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setResponseModal({ open: true, feedbackId: item.id, response: '' })}
                    >
                      <Reply className="w-4 h-4 mr-2" />
                      Add Response
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={responseModal.open}
        onClose={() => setResponseModal({ open: false, feedbackId: null, response: '' })}
        title="Respond to Feedback"
      >
        <div className="space-y-4">
          <div>
            <Label>Response</Label>
            <Textarea
              value={responseModal.response}
              onChange={(e) => setResponseModal({...responseModal, response: e.target.value})}
              placeholder="Enter your response..."
              rows={4}
            />
          </div>
          <Button onClick={handleResponse} className="w-full">Submit Response</Button>
        </div>
      </Modal>
    </div>
  );
}