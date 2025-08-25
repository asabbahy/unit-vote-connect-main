
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Vendor } from '@/models/community';
import VendorTableRow from './VendorTableRow';

interface VendorTableProps {
  vendors: Vendor[];
  onViewDetails: (id: string) => void;
  view: 'list' | 'table';
  onUpdateStatus?: (id: string, status: 'active' | 'pending' | 'inactive') => void;
}

const VendorTable = ({ vendors, onViewDetails, view, onUpdateStatus }: VendorTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Services</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vendors.map((vendor) => (
          <VendorTableRow
            key={vendor.id}
            vendor={vendor}
            onViewDetails={onViewDetails}
            onUpdateStatus={onUpdateStatus}
          />
        ))}
      </TableBody>
    </Table>
  );
};

export default VendorTable;
