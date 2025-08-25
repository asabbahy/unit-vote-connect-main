
import { List, Table } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface VendorViewToggleProps {
  view: 'list' | 'table';
  onViewChange: (view: 'list' | 'table') => void;
}

const VendorViewToggle = ({ view, onViewChange }: VendorViewToggleProps) => {
  return (
    <div className="flex gap-2">
      <Button
        variant={view === 'list' ? 'secondary' : 'outline'}
        size="icon"
        onClick={() => onViewChange('list')}
      >
        <List className="h-4 w-4" />
      </Button>
      <Button
        variant={view === 'table' ? 'secondary' : 'outline'}
        size="icon"
        onClick={() => onViewChange('table')}
      >
        <Table className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default VendorViewToggle;
