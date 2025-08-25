
import React, { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Unit } from '../../models/community';
import { Info, Save } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

interface ChargeRateTableProps {
  units: Unit[];
}

export const ChargeRateTable: React.FC<ChargeRateTableProps> = ({ units }) => {
  const [rateMethod, setRateMethod] = useState<'percentage' | 'weight'>('weight');
  const [totalWeight, setTotalWeight] = useState<number>(1000);
  const [unitRates, setUnitRates] = useState<{id: string, rate: number}[]>(
    units.map(unit => ({ id: unit.id, rate: unit.communalChargeRate || (unit.votingWeight * 10) }))
  );
  
  const handleRateChange = (id: string, value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;
    
    setUnitRates(prev => 
      prev.map(item => 
        item.id === id ? { ...item, rate: numValue } : item
      )
    );
  };
  
  const getTotalPercentage = () => {
    return unitRates.reduce((sum, item) => sum + item.rate, 0);
  };
  
  const handleSave = () => {
    console.log('Saving unit rates:', { 
      method: rateMethod, 
      totalWeight: totalWeight,
      rates: unitRates 
    });
    // In a real implementation, this would save to the backend
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center space-x-2">
              <Switch 
                id="rate-method" 
                checked={rateMethod === 'weight'} 
                onCheckedChange={() => setRateMethod(rateMethod === 'percentage' ? 'weight' : 'percentage')}
              />
              <Label htmlFor="rate-method">
                {rateMethod === 'weight' ? 'Weight Method' : 'Percentage Method'}
              </Label>
            </div>
            
            {rateMethod === 'weight' && (
              <div className="flex items-center gap-2">
                <Label htmlFor="total-weight" className="whitespace-nowrap">Total Weight:</Label>
                <Input 
                  id="total-weight" 
                  type="number" 
                  className="w-24" 
                  value={totalWeight} 
                  onChange={(e) => setTotalWeight(parseInt(e.target.value) || 1000)} 
                />
              </div>
            )}
          </div>
          
          {rateMethod === 'percentage' && (
            <div className="flex items-center gap-2">
              <span>Total:</span>
              <span className={getTotalPercentage() !== 100 ? "font-bold text-red-500" : "font-bold text-green-500"}>
                {getTotalPercentage()}%
              </span>
              {getTotalPercentage() !== 100 && (
                <span className="text-xs text-red-500">
                  (Must equal 100%)
                </span>
              )}
            </div>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <Info className="h-4 w-4" />
          {rateMethod === 'weight' 
            ? `Define each unit's charge rate as a weight out of ${totalWeight}. Total building weight is ${totalWeight}.` 
            : 'Define each unit\'s charge rate as a percentage. Total must equal 100%.'}
        </p>
      </div>
      
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Unit Number</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Area (sq m)</TableHead>
              <TableHead>
                {rateMethod === 'percentage' ? 'Charge Rate (%)' : `Charge Weight (/${totalWeight})`}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {units.map((unit, index) => {
              const unitRate = unitRates.find(item => item.id === unit.id)?.rate || 0;
              return (
                <TableRow key={unit.id}>
                  <TableCell>{unit.number}</TableCell>
                  <TableCell>Owner {index + 1}</TableCell>
                  <TableCell>{unit.sqMeters}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        className="w-24"
                        value={unitRate}
                        onChange={(e) => handleRateChange(unit.id, e.target.value)}
                      />
                      {rateMethod === 'percentage' ? '%' : ''}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex justify-end">
        <Button 
          className="bg-terracotta hover:bg-terracotta/90"
          onClick={handleSave}
          disabled={rateMethod === 'percentage' && getTotalPercentage() !== 100}
        >
          <Save className="h-4 w-4 mr-2" /> Save Charge Rates
        </Button>
      </div>
    </div>
  );
};
