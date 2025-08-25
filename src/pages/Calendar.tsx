
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useAuth } from '../context/AuthContext';

// Mock events data
const MOCK_EVENTS = [
  {
    id: 'e1',
    title: 'Annual Members Meeting',
    description: 'Discussion of yearly plans and budget approval',
    date: '2025-04-20',
    time: '19:00',
    location: 'Community Hall'
  },
  {
    id: 'e2',
    title: 'Pool Maintenance',
    description: 'Pool will be closed for cleaning and maintenance',
    date: '2025-04-25',
    endDate: '2025-04-26',
    location: 'Swimming Pool'
  },
  {
    id: 'e3',
    title: 'Summer BBQ',
    description: 'Community BBQ event with food and activities',
    date: '2025-05-15',
    time: '16:00',
    location: 'Garden Area'
  },
  {
    id: 'e4',
    title: 'Board Meeting',
    description: 'Monthly board meeting to discuss community matters',
    date: '2025-04-10',
    time: '18:00',
    location: 'Meeting Room'
  }
];

const CalendarPage = () => {
  const { user } = useAuth();
  const isBoard = user?.role === 'board';
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  
  // Get events for the selected date
  const getEventsForDate = (selectedDate: Date | undefined) => {
    if (!selectedDate) return [];
    
    const formattedDate = selectedDate.toISOString().split('T')[0];
    return MOCK_EVENTS.filter(event => {
      // Handle single day events
      if (event.date === formattedDate) return true;
      
      // Handle multi-day events
      if (event.endDate) {
        const eventStart = new Date(event.date);
        const eventEnd = new Date(event.endDate);
        const selected = new Date(formattedDate);
        return selected >= eventStart && selected <= eventEnd;
      }
      
      return false;
    });
  };
  
  const selectedDateEvents = getEventsForDate(date);
  
  return (
    <div className="container max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Community Calendar</h1>
      <p className="text-muted-foreground mb-6">
        Stay informed about upcoming events and important dates
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Calendar</CardTitle>
              <CardDescription>Select a date to view events</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>
                Events for {date?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </CardTitle>
              <CardDescription>
                {selectedDateEvents.length === 0 
                  ? 'No events scheduled for this date' 
                  : `${selectedDateEvents.length} event${selectedDateEvents.length > 1 ? 's' : ''} scheduled`
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedDateEvents.length > 0 ? (
                <div className="space-y-4">
                  {selectedDateEvents.map(event => (
                    <div key={event.id} className="p-4 border rounded-md hover:shadow-sm transition-shadow">
                      <h3 className="text-lg font-medium">{event.title}</h3>
                      <p className="text-muted-foreground mt-1">{event.description}</p>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="font-medium">Date: </span>
                          {new Date(event.date).toLocaleDateString()}
                          {event.endDate && ` - ${new Date(event.endDate).toLocaleDateString()}`}
                        </div>
                        {event.time && (
                          <div>
                            <span className="font-medium">Time: </span>
                            {event.time}
                          </div>
                        )}
                        <div>
                          <span className="font-medium">Location: </span>
                          {event.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                  <p>No events scheduled for this date.</p>
                  <p className="mt-2">Select another date or check upcoming events below.</p>
                </div>
              )}
              
              {/* Upcoming Events List */}
              <div className="mt-8">
                <h3 className="text-lg font-medium mb-4">Upcoming Events</h3>
                <div className="space-y-3">
                  {MOCK_EVENTS
                    .filter(event => new Date(event.date) >= new Date())
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                    .slice(0, 4)
                    .map(event => (
                      <div key={event.id} className="flex items-center p-3 border rounded-md hover:bg-muted/50 transition-colors">
                        <div className="mr-4 w-12 h-12 flex flex-col items-center justify-center bg-terracotta/10 rounded-md">
                          <span className="text-sm font-bold text-terracotta">
                            {new Date(event.date).toLocaleDateString('en-US', { day: 'numeric' })}
                          </span>
                          <span className="text-xs text-terracotta">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {event.time ? `${event.time} · ` : ''}{event.location}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {isBoard && (
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Manage Events</CardTitle>
              <CardDescription>Add, edit, or remove community events</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Board members can manage community events from this section.
                You can add new events, edit existing ones, or cancel events as needed.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CalendarPage;
