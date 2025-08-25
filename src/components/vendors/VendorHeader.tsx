
import { Badge } from '@/components/ui/badge';
import { Vendor } from '@/models/community';
import VendorStatusIcon from './VendorStatusIcon';

interface VendorHeaderProps {
  vendor: Vendor;
  onBack: () => void;
}

const VendorHeader = ({ vendor, onBack }: VendorHeaderProps) => {
  return (
    <div className="flex items-center justify-between">
      <div className="cursor-pointer" onClick={onBack}>
        <h1 className="text-3xl font-bold mb-1">Vendor Details</h1>
        <p className="text-muted-foreground">View and manage vendor information</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Status:</span>
        <Badge 
          variant={
            vendor.status === 'active' 
              ? 'secondary' 
              : vendor.status === 'pending' 
                ? 'outline' 
                : 'destructive'
          }
        >
          <VendorStatusIcon status={vendor.status} className="mr-1" />
          {vendor.status}
        </Badge>
      </div>
    </div>
  );
};

export default VendorHeader;
