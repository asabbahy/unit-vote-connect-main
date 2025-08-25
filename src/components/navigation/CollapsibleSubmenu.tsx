
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { 
  SidebarMenuItem,
  SidebarMenuButton
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import SidebarNavItem from './SidebarNavItem';
import { cn } from '@/lib/utils';

interface CollapsibleSubmenuProps {
  title: string;
  icon: React.ReactNode;
  items: Array<{
    to: string;
    icon: React.ReactNode;
    text: string;
  }>;
  isMobile?: boolean;
  closeMenu?: () => void;
}

const CollapsibleSubmenu = ({ 
  title, 
  icon, 
  items, 
  isMobile = false, 
  closeMenu 
}: CollapsibleSubmenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-full"
      >
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="justify-between w-full">
            <div className="flex items-center gap-2">
              {icon}
              <span>{title}</span>
            </div>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform duration-200",
              isOpen && "transform rotate-180"
            )} />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="pl-2 py-1 list-none m-0">
            {items.map((item) => (
              <li key={item.to}>
                <SidebarNavItem
                  key={item.to}
                  to={item.to}
                  icon={item.icon}
                  text={item.text}
                  onClick={isMobile ? closeMenu : undefined}
                />
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default CollapsibleSubmenu;
