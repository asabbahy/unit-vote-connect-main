
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface EntityFieldsProps {
  unit_id: string;
  vendor_id: string;
  units: any[];
  vendors: any[];
  onChange: (name: string, value: string) => void;
}

const EntityFields: React.FC<EntityFieldsProps> = ({
  unit_id,
  vendor_id,
  units,
  vendors,
  onChange
}) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="unit_id">Unit (Optional)</Label>
        <Select 
          value={unit_id} 
          onValueChange={value => onChange('unit_id', value)}
        >
          <SelectTrigger id="unit_id">
            <SelectValue placeholder="Select unit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="no_unit">None</SelectItem>
            {units.map(unit => (
              <SelectItem key={unit.id} value={unit.id}>
                Unit {unit.number}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="vendor_id">Vendor (Optional)</Label>
        <Select 
          value={vendor_id} 
          onValueChange={value => onChange('vendor_id', value)}
        >
          <SelectTrigger id="vendor_id">
            <SelectValue placeholder="Select vendor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="no_vendor">None</SelectItem>
            {vendors.map(vendor => (
              <SelectItem key={vendor.id} value={vendor.id}>
                {vendor.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default EntityFields;
