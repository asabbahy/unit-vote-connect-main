
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { VendorService } from '@/models/community';
import VendorStatusIcon from './VendorStatusIcon';

interface VendorServicesListProps {
  services: VendorService[];
}

const VendorServicesList = ({ services }: VendorServicesListProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Cost</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {services.length > 0 ? (
          services.map(service => (
            <TableRow key={service.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{service.title}</div>
                  <div className="text-sm text-muted-foreground">{service.description}</div>
                </div>
              </TableCell>
              <TableCell>{new Date(service.date).toLocaleDateString()}</TableCell>
              <TableCell>${service.cost.toLocaleString()}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <VendorStatusIcon status={service.status} />
                  <span className="capitalize">{service.status}</span>
                </div>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="text-center">No services found</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default VendorServicesList;
