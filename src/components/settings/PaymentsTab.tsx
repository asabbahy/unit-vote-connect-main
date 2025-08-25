
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { CreditCard } from 'lucide-react';

export const PaymentsTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-terracotta" />
          Payment Settings
        </CardTitle>
        <CardDescription>
          Configure payment methods and policies
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Payment Methods</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Enable Bank Transfer</Label>
              <p className="text-sm text-muted-foreground">
                Allow payments via bank transfer
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Enable Credit Card Payments</Label>
              <p className="text-sm text-muted-foreground">
                Allow payments via credit card (fees may apply)
              </p>
            </div>
            <Switch />
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Late Payment Policy</h3>
          
          <div className="space-y-2">
            <Label htmlFor="grace-period">Grace Period</Label>
            <div className="flex items-center gap-2">
              <Input id="grace-period" type="number" defaultValue="15" min="0" />
              <span>days</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="late-fee">Late Fee</Label>
            <div className="flex items-center gap-2">
              <span>$</span>
              <Input id="late-fee" type="number" defaultValue="25" min="0" />
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Bank Account Information</h3>
          
          <div className="space-y-2">
            <Label htmlFor="bank-name">Bank Name</Label>
            <Input id="bank-name" defaultValue="Community Bank" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="account-name">Account Name</Label>
            <Input id="account-name" defaultValue="Sunset Heights HOA" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="account-number">Account Number</Label>
            <Input id="account-number" defaultValue="••••••••••" type="password" />
          </div>
        </div>
        
        <Button className="bg-terracotta hover:bg-terracotta/90">
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};
