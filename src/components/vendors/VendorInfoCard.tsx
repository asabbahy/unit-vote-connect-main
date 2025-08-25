
import { Building, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Vendor } from '@/models/community';

interface VendorInfoCardProps {
  vendor: Vendor;
  onStatusChange: (status: 'active' | 'pending' | 'inactive') => void;
}

const VendorInfoCard = ({ vendor, onStatusChange }: VendorInfoCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5 text-terracotta" />
          {vendor.name}
        </CardTitle>
        <CardDescription>{vendor.services.join(', ')}</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium mb-2">Contact Information</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Contact Person:</span>
              <span>{vendor.contactName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Email:</span>
              <span>{vendor.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Phone:</span>
              <span>{vendor.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Address:</span>
              <span>{vendor.address}</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium mb-2">Contract Information</h3>
          {vendor.contractStart && vendor.contractEnd ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Contract Period:</span>
                <span>
                  {new Date(vendor.contractStart).toLocaleDateString()} - 
                  {new Date(vendor.contractEnd).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Rating:</span>
                <span>{vendor.rating} / 5</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No active contract</p>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex gap-2 w-full justify-end">
          {vendor.status !== 'active' && (
            <Button 
              variant="secondary"
              onClick={() => onStatusChange('active')}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve Vendor
            </Button>
          )}
          {vendor.status !== 'pending' && (
            <Button 
              variant="secondary"
              onClick={() => onStatusChange('pending')}
            >
              <Clock className="mr-2 h-4 w-4" />
              Set as Pending
            </Button>
          )}
          {vendor.status !== 'inactive' && (
            <Button 
              variant="destructive"
              onClick={() => onStatusChange('inactive')}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Deactivate Vendor
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default VendorInfoCard;
