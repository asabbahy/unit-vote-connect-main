
import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';

interface SidebarNavItemProps {
  to: string;
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
}

const SidebarNavItem = ({ to, icon, text, onClick }: SidebarNavItemProps) => {
  return (
    <SidebarMenuItem>
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) => "w-full"}
      >
        {({ isActive }) => (
          <SidebarMenuButton 
            asChild={false} 
            isActive={isActive}
            className={cn(
              "w-full",
              isActive && "text-terracotta font-medium" 
            )}
          >
            {icon}
            <span>{text}</span>
          </SidebarMenuButton>
        )}
      </NavLink>
    </SidebarMenuItem>
  );
};

export default SidebarNavItem;
