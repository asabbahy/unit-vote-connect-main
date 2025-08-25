
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Lock } from 'lucide-react';

export const SecurityTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-terracotta" />
          Security Settings
        </CardTitle>
        <CardDescription>
          Configure security and access settings
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Access Control</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Require Email Verification</Label>
              <p className="text-sm text-muted-foreground">
                Users must verify their email to access the system
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Board Approval for New Users</Label>
              <p className="text-sm text-muted-foreground">
                New users must be approved by a board member
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Data Protection</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Enable Data Backup</Label>
              <p className="text-sm text-muted-foreground">
                Automatically backup community data weekly
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="retention">Data Retention Period</Label>
            <div className="flex items-center gap-2">
              <Input id="retention" type="number" defaultValue="24" min="1" />
              <span>months</span>
            </div>
          </div>
        </div>
        
        <Button className="bg-terracotta hover:bg-terracotta/90">
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};
