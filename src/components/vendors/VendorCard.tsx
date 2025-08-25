
import { Building, Phone, Mail, Calendar, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Vendor, VendorContract } from '@/models/community';
import { useCommunity } from '@/context/CommunityContext';

interface VendorCardProps {
  vendor: Vendor;
  onViewDetails: (id: string) => void;
}

const VendorCard = ({ vendor, onViewDetails }: VendorCardProps) => {
  const { getVendorContracts } = useCommunity();
  const contracts = getVendorContracts(vendor.id);
  const activeContract = contracts.find(c => c.status === 'active');

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5 text-terracotta" />
              {vendor.name}
            </CardTitle>
            <CardDescription>{vendor.services.join(', ')}</CardDescription>
          </div>
          <Badge 
            variant={
              vendor.status === 'active' 
                ? 'secondary' 
                : vendor.status === 'pending' 
                  ? 'outline' 
                  : 'destructive'
            }
          >
            {vendor.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <span>{vendor.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <span>{vendor.email}</span>
        </div>
        {activeContract && (
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>
              Contract: {new Date(activeContract.startDate).toLocaleDateString()} - 
              {new Date(activeContract.endDate).toLocaleDateString()}
            </span>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" onClick={() => onViewDetails(vendor.id)}>
          <span>View Details</span>
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default VendorCard;
