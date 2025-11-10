import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  DoorOpen,
  Calendar,
  Users,
  UsersRound,
  Package,
  BarChart3,
  CreditCard,
  MessageSquare,
  Settings,
  Home,
  User,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { QueenScallopHorizontal } from "@/components/branding/QueenScallopShell";

const navigationItems = [
  { title: "Home", url: createPageUrl("Home"), icon: Home },
  { title: "Dashboard", url: createPageUrl("Dashboard"), icon: LayoutDashboard },
  { title: "Rooms", url: createPageUrl("Rooms"), icon: DoorOpen },
  { title: "Bookings", url: createPageUrl("Bookings"), icon: Calendar },
  { title: "Customers", url: createPageUrl("Customers"), icon: Users },
  { title: "Staff", url: createPageUrl("Staff"), icon: UsersRound },
  { title: "Inventory", url: createPageUrl("Inventory"), icon: Package },
  { title: "Reports", url: createPageUrl("Reports"), icon: BarChart3 },
  { title: "Payments", url: createPageUrl("Payments"), icon: CreditCard },
  { title: "Feedback", url: createPageUrl("Feedback"), icon: MessageSquare },
  { title: "Settings", url: createPageUrl("Settings"), icon: Settings },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <SidebarProvider>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;600&family=Cinzel+Decorative:wght@400;600;700&family=Cinzel:wght@300;400;600&family=Cormorant+Garamond:wght@300;400;600&display=swap');
        
        :root {
          --primary: #AEE8E1;
          --secondary: #C7FFF1;
          --accent: #D4AF37;
          --background: #FAFEFF;
          --text: #0E1E25;
          --card-bg: rgba(255, 255, 255, 0.7);
        }
        
        body {
          font-family: 'Lato', sans-serif;
          background: linear-gradient(135deg, #FAFEFF 0%, #F0FCFF 100%);
          color: var(--text);
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Playfair Display', serif;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(174, 232, 225, 0.3);
          box-shadow: 0 8px 32px rgba(14, 30, 37, 0.08);
        }
      `}</style>

      <div className="min-h-screen flex w-full">
        {/* Sidebar Navigation - Clean & Professional */}
        <Sidebar className="border-r border-primary/20 bg-white/95 backdrop-blur-sm">
          <SidebarHeader className="border-b border-primary/20 p-6">
            <Link 
              to={createPageUrl("Home")} 
              className="block"
              aria-label="Hotel KAI Maldives — Return to home"
            >
              <QueenScallopHorizontal 
                size="medium" 
                variant="default"
                aria-label="Hotel KAI Maldives logo — Queen Scallop Shell emblem"
              />
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="p-2">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium text-text/50 uppercase tracking-wider px-2 py-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-primary/15 hover:text-accent transition-colors duration-200 rounded-lg mb-1 ${
                          location.pathname === item.url ? 'bg-primary/20 text-accent border-l-2 border-accent' : ''
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-3 py-2.5">
                          <item.icon className="w-4 h-4" strokeWidth={1.5} />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 flex flex-col overflow-auto">
          {/* Mobile Header - Frosted Glass Effect */}
          <header className="bg-white/85 backdrop-blur-lg border-b border-primary/20 px-6 py-4 md:hidden sticky top-0 z-50">
            <div className="flex items-center justify-between">
              <Link 
                to={createPageUrl("Home")}
                aria-label="Hotel KAI Maldives — Return to home"
              >
                <QueenScallopHorizontal 
                  size="small" 
                  variant="default"
                  aria-label="Hotel KAI Maldives logo — Queen Scallop Shell emblem"
                />
              </Link>
              <SidebarTrigger className="hover:bg-primary/15 p-2 rounded-lg transition-colors duration-200" />
            </div>
          </header>

          <div className="flex-1">
            {/* Top Bar with Admin Profile */}
            {user && (
              <header className="bg-white/85 backdrop-blur-lg border-b border-primary/20 px-6 py-4 sticky top-0 z-40">
                <div className="flex justify-between items-center">
                  <div></div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => navigate('/admin/profile')}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <User className="w-5 h-5 text-accent" />
                      <span className="font-medium">{user.name || 'Admin'}</span>
                    </button>
                    <button
                      onClick={logout}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </header>
            )}
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}