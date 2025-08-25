
import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Currency } from '../../models/financial';

interface ExchangeRate {
  from: Currency;
  to: Currency;
  rate: number;
}

interface CurrencySettingsProps {
  defaultCurrency: Currency;
  onDefaultCurrencyChange: (currency: Currency) => void;
}

export const CurrencySettings: React.FC<CurrencySettingsProps> = ({ 
  defaultCurrency,
  onDefaultCurrencyChange
}) => {
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>([
    { from: 'USD', to: 'EUR', rate: 0.92 },
    { from: 'USD', to: 'LBP', rate: 89000 },
    { from: 'EUR', to: 'USD', rate: 1.09 },
    { from: 'EUR', to: 'LBP', rate: 97000 },
    { from: 'LBP', to: 'USD', rate: 0.000011 },
    { from: 'LBP', to: 'EUR', rate: 0.000010 },
  ]);

  const [editRate, setEditRate] = useState<ExchangeRate | null>(null);
  const [newRate, setNewRate] = useState<string>('');

  const handleEditRate = (rate: ExchangeRate) => {
    setEditRate(rate);
    setNewRate(rate.rate.toString());
  };

  const handleSaveRate = () => {
    if (editRate && newRate) {
      const updatedRates = exchangeRates.map(rate => 
        rate.from === editRate.from && rate.to === editRate.to
          ? { ...rate, rate: parseFloat(newRate) }
          : rate
      );
      setExchangeRates(updatedRates);
      setEditRate(null);
    }
  };

  const currencies: Currency[] = ['USD', 'EUR', 'LBP'];
  const currencySymbols: Record<Currency, string> = {
    'USD': '$',
    'EUR': '€',
    'LBP': 'L£'
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="h-5 w-5 text-terracotta">
            $
          </span>
          Currency Settings
        </CardTitle>
        <CardDescription>
          Configure default currency and exchange rates
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Default Currency</Label>
          <Select 
            value={defaultCurrency} 
            onValueChange={(value) => onDefaultCurrencyChange(value as Currency)}
          >
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {currencies.map(currency => (
                <SelectItem key={currency} value={currency}>
                  {currency} ({currencySymbols[currency]})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">
            This currency will be used as the default for all financial transactions
          </p>
        </div>

        <div className="space-y-2">
          <Label>Exchange Rates</Label>
          <p className="text-sm text-muted-foreground mb-4">
            Set exchange rates between currencies for automatic conversion
          </p>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead className="w-24">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exchangeRates.map((rate, index) => (
                <TableRow key={`${rate.from}-${rate.to}`}>
                  <TableCell>{rate.from} ({currencySymbols[rate.from]})</TableCell>
                  <TableCell>{rate.to} ({currencySymbols[rate.to]})</TableCell>
                  <TableCell>
                    {editRate && editRate.from === rate.from && editRate.to === rate.to ? (
                      <Input
                        type="number"
                        step="0.000001"
                        min="0"
                        value={newRate}
                        onChange={(e) => setNewRate(e.target.value)}
                        className="w-24"
                      />
                    ) : (
                      rate.rate.toLocaleString('en-US', {
                        minimumFractionDigits: rate.to === 'LBP' ? 0 : 4,
                        maximumFractionDigits: rate.to === 'LBP' ? 0 : 6
                      })
                    )}
                  </TableCell>
                  <TableCell>
                    {editRate && editRate.from === rate.from && editRate.to === rate.to ? (
                      <Button size="sm" variant="outline" onClick={handleSaveRate}>
                        Save
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost" onClick={() => handleEditRate(rate)}>
                        Edit
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        <Button className="bg-terracotta hover:bg-terracotta/90">
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};
