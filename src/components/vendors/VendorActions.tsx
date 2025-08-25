
import { Vendor } from '@/models/community';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Check, Ban, Wrench, Phone, Mail } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import MaintenanceRequestDialog from './MaintenanceRequestDialog';

interface VendorActionsProps {
  vendor: Vendor;
  onViewDetails: (id: string) => void;
  onUpdateStatus?: (id: string, status: 'active' | 'pending' | 'inactive') => void;
}

const VendorActions = ({ vendor, onViewDetails, onUpdateStatus }: VendorActionsProps) => {
  const { toast } = useToast();
  const [maintenanceDialogOpen, setMaintenanceDialogOpen] = useState(false);

  const handleStatusUpdate = (vendorId: string, status: 'active' | 'pending' | 'inactive', vendorName: string) => {
    if (onUpdateStatus) {
      onUpdateStatus(vendorId, status);
    }

    // Show a toast notification to confirm the action
    const statusMessages = {
      'active': 'approved',
      'pending': 'set to pending',
      'inactive': 'suspended'
    };
    
    toast({
      title: `Vendor ${statusMessages[status]}`,
      description: `${vendorName} has been ${statusMessages[status]}.`,
    });
  };

  const handleCallVendor = (phone: string, name: string) => {
    window.location.href = `tel:${phone}`;
    toast({
      title: "Calling vendor",
      description: `Initiating call to ${name} at ${phone}`,
    });
  };

  const handleMaintenanceRequest = () => {
    setMaintenanceDialogOpen(true);
  };

  const handleMaintenanceSubmit = (data: any) => {
    toast({
      title: "Maintenance request submitted",
      description: `Request "${data.title}" has been sent to ${vendor.name}`,
    });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-muted"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
          <DropdownMenuItem onClick={() => onViewDetails(vendor.id)}>
            View Details
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => window.location.href = `mailto:${vendor.email}`}>
            <Mail className="mr-2 h-4 w-4" />
            Send Email
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => handleCallVendor(vendor.phone, vendor.name)}>
            <Phone className="mr-2 h-4 w-4" />
            Call Vendor
          </DropdownMenuItem>
          
          {/* Only show maintenance request option for active vendors */}
          {vendor.status === 'active' && (
            <DropdownMenuItem onClick={handleMaintenanceRequest}>
              <Wrench className="mr-2 h-4 w-4" />
              Create Maintenance Request
            </DropdownMenuItem>
          )}
          
          {vendor.status !== 'active' && (
            <DropdownMenuItem 
              onClick={() => handleStatusUpdate(vendor.id, 'active', vendor.name)}
              className="text-green-600 hover:text-green-800"
            >
              <Check className="mr-2 h-4 w-4" />
              Approve Vendor
            </DropdownMenuItem>
          )}
          
          {vendor.status === 'active' && (
            <DropdownMenuItem 
              onClick={() => handleStatusUpdate(vendor.id, 'pending', vendor.name)}
            >
              Set as Pending
            </DropdownMenuItem>
          )}
          
          {vendor.status !== 'inactive' && (
            <DropdownMenuItem 
              onClick={() => handleStatusUpdate(vendor.id, 'inactive', vendor.name)}
              className="text-red-600 hover:text-red-800"
            >
              <Ban className="mr-2 h-4 w-4" />
              Suspend Vendor
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <MaintenanceRequestDialog 
        vendor={vendor}
        open={maintenanceDialogOpen}
        onOpenChange={setMaintenanceDialogOpen}
        onSubmit={handleMaintenanceSubmit}
      />
    </>
  );
};

export default VendorActions;
