
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { 
  Home, 
  Wallet,
  BarChart3,
  CalendarIcon, 
  Bell, 
  Users, 
  Building, 
  Settings, 
  Menu, 
  X,
  FileText,
  Scale,
  Calculator,
  CreditCard,
  Shield,
  Receipt,
  ChartPie,
  ListCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Sidebar from './navigation/Sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
    } catch (error) {
      console.error("Logout failed:", error);
      toast({
        title: "Logout Failed",
        description: "There was a problem logging you out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const isBoard = user?.role === 'board';
  
  // Navigation items configuration
  const navItems = [
    { text: 'Dashboard', to: '/', icon: <Home size={20} /> },
    { text: 'Financials', to: '/financials', icon: <Wallet size={20} /> },
    { text: 'Voting', to: '/voting', icon: <BarChart3 size={20} /> },
    { text: 'Calendar', to: '/calendar', icon: <CalendarIcon size={20} /> },
    { text: 'Notifications', to: '/notifications', icon: <Bell size={20} /> },
    // Board-only items
    ...(isBoard ? [
      { text: 'Community', to: '/community', icon: <Users size={20} /> },
      { text: 'Vendors', to: '/vendors', icon: <Building size={20} /> }
    ] : [])
  ];

  // Settings submenu items (only for board members)
  const settingsItems = isBoard ? [
    { text: 'Community', to: '/settings/community', icon: <Building size={18} /> },
    { text: 'Documents', to: '/settings/documents', icon: <FileText size={18} /> },
    { text: 'Charges', to: '/settings/charges', icon: <Scale size={18} /> },
    { text: 'Rules', to: '/settings/rules', icon: <Building size={18} /> },
    { text: 'Notifications', to: '/settings/notifications', icon: <Bell size={18} /> },
    { text: 'Security', to: '/settings/security', icon: <Shield size={18} /> },
  ] : [];

  // Financial management submenu items
  const financialManagementItems = isBoard ? [
    { text: 'Chart of Accounts', to: '/financial-management/chart-of-accounts', icon: <ListCheck size={18} /> },
    { text: 'General Ledger', to: '/financial-management/ledger', icon: <FileText size={18} /> },
    { text: 'Expenses', to: '/financial-management/expenses', icon: <Receipt size={18} /> },
    { text: 'Budgeting', to: '/financial-management/budget', icon: <Calculator size={18} /> },
    { text: 'Budget Planning', to: '/financial-management/budget-planning', icon: <Calculator size={18} /> },
    { text: 'Currency Settings', to: '/financial-management/currency', icon: <CreditCard size={18} /> },
    { text: 'Payment Settings', to: '/financial-management/payments', icon: <Receipt size={18} /> },
    { text: 'Reserve Funds', to: '/financial-management/reserves', icon: <Wallet size={18} /> },
    { text: 'Reports', to: '/financial-management/reports', icon: <ChartPie size={18} /> },
  ] : [];

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen bg-gray-50 w-full">
        {/* Mobile Menu Button */}
        {isMobile && (
          <Button
            variant="ghost"
            size="icon"
            className="fixed top-4 left-4 z-50"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        )}

        {/* Sidebar */}
        <Sidebar
          user={user}
          navItems={navItems}
          isMenuOpen={isMenuOpen}
          isMobile={isMobile}
          onLogout={handleLogout}
          closeMenu={closeMenu}
          toggleMenu={toggleMenu}  // Pass toggleMenu function to Sidebar
          submenus={[
            ...(isBoard ? [
              {
                title: 'Settings',
                icon: <Settings size={20} />,
                items: settingsItems
              },
              {
                title: 'Financial Management',
                icon: <Wallet size={20} />,
                items: financialManagementItems
              }
            ] : [])
          ]}
        />

        {/* Main Content */}
        <main 
          className={cn(
            "flex-1 overflow-y-auto p-5",
            isMobile && isMenuOpen && "opacity-50"
          )}
          onClick={isMobile && isMenuOpen ? closeMenu : undefined}
        >
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
