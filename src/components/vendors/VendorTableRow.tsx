
import { Vendor } from '@/models/community';
import { Badge } from '@/components/ui/badge';
import { TableCell, TableRow } from '@/components/ui/table';
import { Building } from 'lucide-react';
import VendorActions from './VendorActions';
import VendorStatusIcon from './VendorStatusIcon';
import { useNavigate } from 'react-router-dom';

interface VendorTableRowProps {
  vendor: Vendor;
  onViewDetails: (id: string) => void;
  onUpdateStatus?: (id: string, status: 'active' | 'pending' | 'inactive') => void;
}

const VendorTableRow = ({ vendor, onViewDetails, onUpdateStatus }: VendorTableRowProps) => {
  const navigate = useNavigate();
  
  const handleRowClick = () => {
    navigate(`/vendors/${vendor.id}`);
  };
  
  return (
    <TableRow 
      key={vendor.id} 
      className="cursor-pointer hover:bg-muted/50"
    >
      <TableCell onClick={handleRowClick}>
        <div className="flex items-center gap-2">
          <Building className="h-4 w-4 text-muted-foreground" />
          <div>
            <div className="font-medium">{vendor.name}</div>
            <div className="text-sm text-muted-foreground">{vendor.contactName}</div>
          </div>
        </div>
      </TableCell>
      <TableCell onClick={handleRowClick}>
        <div className="flex flex-wrap gap-1">
          {vendor.services.map((service) => (
            <Badge key={service} variant="outline">
              {service}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell onClick={handleRowClick} className="text-center">
        <div className="flex justify-center">
          <Badge 
            variant={
              vendor.status === 'active' 
                ? 'secondary' 
                : vendor.status === 'pending' 
                  ? 'outline' 
                  : 'destructive'
            }
          >
            <VendorStatusIcon status={vendor.status} />
            <span className="ml-1">{vendor.status}</span>
          </Badge>
        </div>
      </TableCell>
      <TableCell className="text-right p-2">
        <div className="flex justify-end">
          <VendorActions 
            vendor={vendor} 
            onViewDetails={onViewDetails} 
            onUpdateStatus={onUpdateStatus} 
          />
        </div>
      </TableCell>
    </TableRow>
  );
};

export default VendorTableRow;
