import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import QueenScallopShell, { QueenScallopMark } from "@/components/branding/QueenScallopShell";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("Thank you for contacting us! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - Clean, Still, Luxurious */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/690737e277fd1a955fca01aa/884c9b536_WhatsAppImage2025-11-02at164343_38c8533c.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >
          {/* Subtle overlay for readability */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-text/25 via-text/15 to-background/92"
            style={{ backdropFilter: 'blur(1px)' }}
          ></div>
        </div>
        
        {/* Static Calico Scallop Shell Logo + Brand Identity */}
        <div className="relative z-10 text-center px-4">
          <div className="mb-10">
            <QueenScallopShell 
              variant="white" 
              size="large"
              aria-label="Hotel KAI Maldives logo — Queen Scallop Shell emblem"
            />
          </div>

          {/* Tagline - Still & Elegant */}
          <p 
            className="text-xl md:text-2xl text-white font-light tracking-wide mt-8"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
            }}
          >
            Where Luxury Meets Its Home.
          </p>

          {/* Minimal Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
            <div className="w-6 h-10 border border-white/30 rounded-full flex justify-center p-2">
              <div className="w-1 h-2 bg-white/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-text">
              Discover Paradise
            </h2>
            <p className="text-center text-text/60 max-w-3xl mx-auto text-lg">
              KAI Maldives embodies the art of oceanfront luxury. With secluded villas, world-class cuisine, 
              and serene spa experiences, we create unforgettable stays where nature and comfort meet in harmony.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Luxury Villas",
                image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80",
                description: "Over-water and beach villas with private pools and stunning ocean views"
              },
              {
                title: "World-Class Spa",
                image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
                description: "Rejuvenating treatments inspired by traditional and modern wellness practices"
              },
              {
                title: "Exquisite Dining",
                image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
                description: "International cuisine crafted by renowned chefs with fresh local ingredients"
              }
            ].map((item, index) => (
              <div key={index}>
                <Card className="glass-card border-none overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-text/80 to-transparent"></div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-text">{item.title}</h3>
                    <p className="text-text/70">{item.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text">
              Get In Touch
            </h2>
            <p className="text-text/60 text-lg">
              Ready to experience paradise? Contact us today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <Card className="glass-card border-none p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-white/50 border-primary/30 focus:border-accent"
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white/50 border-primary/30 focus:border-accent"
                      required
                    />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="bg-white/50 border-primary/30 focus:border-accent min-h-32"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-accent/90 text-text font-semibold transition-colors duration-200"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="glass-card border-none p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-text/70">info@kaimaldives.com</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-none p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <p className="text-text/70">+960 792 4589</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-none p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Address</h3>
                    <p className="text-text/70">Coral Reef Villa Zone<br/>South Atoll, Maldives</p>
                  </div>
                </div>
              </Card>

              <div className="glass-card rounded-xl overflow-hidden h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254738.26990780332!2d73.09317!3d4.17521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b3f7f0c6c0a2c1b%3A0x6c6c6c6c6c6c6c6c!2sMaldives!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Hotel KAI Maldives Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Refined & Elegant */}
      <footer className="bg-text text-background py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <QueenScallopMark 
              size="medium" 
              variant="white"
              aria-label="Hotel KAI Maldives — Queen Scallop Shell emblem"
            />
          </div>
          <p className="text-sm mb-2">© 2025 Hotel KAI — Maldives</p>
          <p 
            className="text-xs text-background/70 mb-6" 
            style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontStyle: 'italic' 
            }}
          >
            Where Luxury Meets Its Home.
          </p>
          <div className="flex justify-center gap-8 text-sm">
            <a href="#" className="hover:text-accent transition-colors duration-200">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors duration-200">Facebook</a>
            <a href="#" className="hover:text-accent transition-colors duration-200">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}