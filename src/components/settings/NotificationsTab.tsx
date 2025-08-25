
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Bell } from 'lucide-react';

export const NotificationsTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-terracotta" />
          Notification Settings
        </CardTitle>
        <CardDescription>
          Configure how and when notifications are sent
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium">WhatsApp Integration</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Enable WhatsApp Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Send important notifications via WhatsApp
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="whatsapp-api">WhatsApp Business API Key</Label>
            <Input id="whatsapp-api" type="password" defaultValue="••••••••••••••••" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Email Notifications</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Payment Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Send payment reminders via email
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Vote Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Send notifications about open votes
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base">Community Events</Label>
              <p className="text-sm text-muted-foreground">
                Send notifications about upcoming events
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
        
        <Button className="bg-terracotta hover:bg-terracotta/90">
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};
