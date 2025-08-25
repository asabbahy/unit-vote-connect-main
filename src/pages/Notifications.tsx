
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Check, MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock notifications
const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Budget Vote Reminder',
    message: 'Don\'t forget to cast your vote on the 2025 budget proposal. Voting closes on April 15.',
    date: '2025-04-02',
    read: true,
    type: 'announcement'
  },
  {
    id: 'n2',
    title: 'Maintenance Notice',
    message: 'The swimming pool will be closed for maintenance on April 25-26. We apologize for any inconvenience.',
    date: '2025-04-01',
    read: false,
    type: 'announcement'
  },
  {
    id: 'n3',
    title: 'Payment Received',
    message: 'Thank you for your payment of $450.00. Your account has been credited.',
    date: '2025-04-03',
    read: false,
    type: 'financial'
  },
  {
    id: 'n4',
    title: 'Community BBQ',
    message: 'Join us for our summer BBQ on May 15 at 4 PM. Food and drinks will be provided.',
    date: '2025-03-30',
    read: true,
    type: 'event'
  }
];

// Mock messages
const MOCK_MESSAGES = [
  {
    id: 'm1',
    sender: 'Board',
    content: 'Please review the new landscaping proposal for the front entrance.',
    timestamp: '2025-04-05T10:30:00',
    read: false
  },
  {
    id: 'm2',
    sender: 'Management',
    content: 'Your request for balcony repair has been received and scheduled for next week.',
    timestamp: '2025-04-02T16:45:00',
    read: true
  },
  {
    id: 'm3',
    sender: 'You',
    content: 'When will the gym equipment be replaced?',
    timestamp: '2025-04-01T09:15:00',
    read: true
  },
  {
    id: 'm4',
    sender: 'Board',
    content: 'The gym equipment replacement is scheduled for May. We\'ll send more details soon.',
    timestamp: '2025-04-01T14:20:00',
    read: true
  }
];

const NotificationsPage = () => {
  const { user } = useAuth();
  const isBoard = user?.role === 'board';
  const [notifications, setNotifications] = React.useState(MOCK_NOTIFICATIONS);
  const [messages, setMessages] = React.useState(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = React.useState('');
  
  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // Format timestamp for display
  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });
  };
  
  // Mark notification as read
  const markAsRead = (id: string) => {
    setNotifications(prevNotifications => 
      prevNotifications.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };
  
  // Calculate unread counts
  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.filter(m => !m.read && m.sender !== 'You').length;
  
  // Send a new message
  const sendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: `m${messages.length + 1}`,
        sender: 'You',
        content: newMessage,
        timestamp: new Date().toISOString(),
        read: true
      };
      setMessages([newMsg, ...messages]);
      setNewMessage('');
    }
  };
  
  return (
    <div className="container max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Notifications</h1>
      <p className="text-muted-foreground mb-6">
        {isBoard 
          ? 'Manage communications and stay updated on community matters'
          : 'Stay updated on important announcements and communications'
        }
      </p>
      
      <Tabs defaultValue="notifications" className="mb-6">
        <TabsList className="grid grid-cols-2 w-full max-w-xs mb-4">
          <TabsTrigger value="notifications" className="relative">
            Announcements
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-terracotta text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="messages" className="relative">
            Messages
            {unreadMessages > 0 && (
              <span className="absolute -top-1 -right-1 bg-terracotta text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-terracotta" />
                Announcements & Notifications
              </CardTitle>
              <CardDescription>
                Important information and updates from the community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.length > 0 ? (
                  notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`p-4 border rounded-md ${!notification.read ? 'bg-muted/50 border-terracotta/30' : ''}`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex justify-between items-start">
                        <h3 className={`text-lg ${!notification.read ? 'font-medium' : ''}`}>
                          {notification.title}
                        </h3>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(notification.date)}
                        </span>
                      </div>
                      <p className="mt-2 text-muted-foreground">
                        {notification.message}
                      </p>
                      {!notification.read && (
                        <div className="mt-3 flex justify-end">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-xs flex items-center gap-1"
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(notification.id);
                            }}
                          >
                            <Check className="h-3 w-3" />
                            Mark as read
                          </Button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No notifications at this time</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="messages">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-terracotta" />
                Messages
              </CardTitle>
              <CardDescription>
                Direct messages between you and the management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-6">
                <Input
                  placeholder="Type your message here..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                />
                <Button onClick={sendMessage} className="flex items-center gap-2 bg-terracotta hover:bg-terracotta/90">
                  <Send className="h-4 w-4" />
                  Send
                </Button>
              </div>
              
              <div className="space-y-4">
                {messages.length > 0 ? (
                  messages.map(message => (
                    <div 
                      key={message.id} 
                      className={`p-4 rounded-md ${
                        message.sender === 'You' 
                          ? 'bg-terracotta/10 ml-8' 
                          : `border ${!message.read ? 'bg-muted/50 border-terracotta/30' : ''} mr-8`
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h3 className={`text-sm font-medium ${message.sender === 'You' ? 'text-terracotta' : ''}`}>
                          {message.sender}
                        </h3>
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(message.timestamp)}
                        </span>
                      </div>
                      <p className="mt-2">
                        {message.content}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No messages yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {isBoard && (
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Send Announcements</CardTitle>
              <CardDescription>
                Create and send announcements to community members
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Use this section to send important notifications to homeowners and tenants.
                You can create WhatsApp notifications, email announcements, or in-app messages.
              </p>
              
              <div className="mt-4">
                <Button className="bg-terracotta hover:bg-terracotta/90">
                  Create New Announcement
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
