
import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import SidebarNavItem from './SidebarNavItem';
import CollapsibleSubmenu from './CollapsibleSubmenu';
import UserProfile from './UserProfile';
import { User } from '@/context/AuthContext';
import { 
  Sidebar as ShadcnSidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu,
  useSidebar 
} from '@/components/ui/sidebar';
import { Sheet, SheetContent } from '@/components/ui/sheet';

interface SubmenuConfig {
  title: string;
  icon: React.ReactNode;
  items: Array<{
    to: string;
    icon: React.ReactNode;
    text: string;
  }>;
}

interface SidebarProps {
  user: User | null;
  navItems: Array<{
    to: string;
    icon: React.ReactNode;
    text: string;
  }>;
  submenus: SubmenuConfig[];
  isMenuOpen: boolean;
  isMobile: boolean;
  onLogout: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
}

const Sidebar = ({
  user,
  navItems,
  submenus,
  isMenuOpen,
  isMobile,
  onLogout,
  closeMenu,
  toggleMenu
}: SidebarProps) => {
  const { state } = useSidebar();
  
  // Mobile sidebar version
  if (isMobile) {
    return (
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen => setIsMenuOpen ? toggleMenu() : closeMenu()}>
        <SheetContent
          side="left"
          className="w-[280px] p-0 bg-white"
        >
          <div className="flex flex-col h-full">
            {/* App Logo */}
            <div className="p-4 border-b">
              <Link to="/" className="flex items-center" onClick={closeMenu}>
                <div className="w-8 h-8 bg-terracotta rounded-lg mr-2"></div>
                <div className="font-bold text-lg">HOA Connect</div>
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-2">
              <nav className="flex flex-col gap-1 px-2">
                <ul className="list-none p-0 m-0 flex flex-col w-full gap-1">
                  {navItems.map(item => (
                    <li key={item.to}>
                      <SidebarNavItem 
                        to={item.to} 
                        icon={item.icon} 
                        text={item.text} 
                        onClick={closeMenu}
                      />
                    </li>
                  ))}

                  {/* Submenu sections */}
                  {submenus.map(submenu => (
                    <li key={submenu.title}>
                      <CollapsibleSubmenu 
                        title={submenu.title} 
                        icon={submenu.icon} 
                        items={submenu.items} 
                        isMobile={true} 
                        closeMenu={closeMenu} 
                      />
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* User Profile */}
            <div className="p-4 border-t mt-auto">
              <UserProfile user={user} onLogout={onLogout} />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop sidebar version
  return (
    <ShadcnSidebar className="border-r border-gray-200 shrink-0 h-screen">
      <SidebarHeader className="p-4">
        <Link to="/" className="flex items-center">
          <div className="w-8 h-8 bg-terracotta rounded-lg mr-2"></div>
          <div className="font-bold text-lg">HOA Connect</div>
        </Link>
      </SidebarHeader>
      
      <SidebarContent className="px-2">
        <ul className="list-none p-0 m-0 flex flex-col w-full gap-1">
          {navItems.map(item => (
            <li key={item.to}>
              <SidebarNavItem 
                key={item.to} 
                to={item.to} 
                icon={item.icon} 
                text={item.text} 
              />
            </li>
          ))}
          
          {/* Submenu sections */}
          {submenus.map(submenu => (
            <li key={submenu.title}>
              <CollapsibleSubmenu 
                key={submenu.title} 
                title={submenu.title} 
                icon={submenu.icon} 
                items={submenu.items} 
              />
            </li>
          ))}
        </ul>
      </SidebarContent>
      
      <SidebarFooter className="p-4 mt-auto">
        <UserProfile user={user} onLogout={onLogout} />
      </SidebarFooter>
    </ShadcnSidebar>
  );
};

export default Sidebar;
