
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '../context/AuthContext';
import { useCommunity } from '../context/CommunityContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HomeIcon, User, UserCheck, UserMinus, UserPlus, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CommunityPage = () => {
  const { user } = useAuth();
  const { units, community } = useCommunity();
  const navigate = useNavigate();
  
  // Only board members can access this page
  if (user?.role !== 'board') {
    navigate('/');
    return null;
  }
  
  return (
    <div className="container max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Community Management</h1>
      <p className="text-muted-foreground mb-6">
        Manage units, owners, tenants, and community settings
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <HomeIcon className="h-5 w-5 text-terracotta" />
              Total Units
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{community?.totalUnits}</div>
            <p className="text-sm text-muted-foreground">
              Active units in the community
            </p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-terracotta" />
              Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-sm text-muted-foreground">
              Registered homeowners and tenants
            </p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-terracotta" />
              Board Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-sm text-muted-foreground">
              Active board members
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="units" className="mb-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md mb-4">
          <TabsTrigger value="units">Units</TabsTrigger>
          <TabsTrigger value="owners">Owners</TabsTrigger>
          <TabsTrigger value="board">Board</TabsTrigger>
        </TabsList>
        
        <TabsContent value="units">
          <Card>
            <CardHeader>
              <CardTitle>Units Management</CardTitle>
              <CardDescription>
                Manage units and their associations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button className="bg-terracotta hover:bg-terracotta/90">
                  Add New Unit
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="py-3 px-4">Unit Number</th>
                      <th className="py-3 px-4">Size (sqm)</th>
                      <th className="py-3 px-4">Owner</th>
                      <th className="py-3 px-4">Tenant</th>
                      <th className="py-3 px-4">Voting Weight</th>
                      <th className="py-3 px-4">Balance</th>
                      <th className="py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {units.map(unit => (
                      <tr key={unit.id} className="border-b">
                        <td className="py-3 px-4">{unit.number}</td>
                        <td className="py-3 px-4">{unit.sqMeters} sqm</td>
                        <td className="py-3 px-4">
                          {unit.ownerId === '1' ? 'John Smith' : 
                           unit.ownerId === '3' ? 'Michael Wong' : 
                           unit.ownerId === '4' ? 'Emma Davis' : 
                           unit.ownerId === '5' ? 'Robert Jones' : 'Unknown'}
                        </td>
                        <td className="py-3 px-4">
                          {unit.tenantId ? 'Sarah Johnson' : 'N/A'}
                        </td>
                        <td className="py-3 px-4">{(unit.votingWeight * 100).toFixed(0)}%</td>
                        <td className={`py-3 px-4 ${unit.balance >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                          ${Math.abs(unit.balance).toLocaleString()}
                          {unit.balance >= 0 ? ' Credit' : ' Due'}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="owners">
          <Card>
            <CardHeader>
              <CardTitle>Homeowners Management</CardTitle>
              <CardDescription>
                Manage homeowners and their access
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button className="bg-terracotta hover:bg-terracotta/90 flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  Add Owner
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="py-3 px-4">Name</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Units</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3 px-4">John Smith</td>
                      <td className="py-3 px-4">owner@example.com</td>
                      <td className="py-3 px-4">101, 102</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Active</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm" className="text-red-500">Deactivate</Button>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">Emma Davis</td>
                      <td className="py-3 px-4">emma@example.com</td>
                      <td className="py-3 px-4">103</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Active</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm" className="text-red-500">Deactivate</Button>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">Michael Wong</td>
                      <td className="py-3 px-4">board@example.com</td>
                      <td className="py-3 px-4">104</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Active</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm" className="text-red-500">Deactivate</Button>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">Robert Jones</td>
                      <td className="py-3 px-4">robert@example.com</td>
                      <td className="py-3 px-4">105</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">Pending</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm" className="text-green-500 flex items-center gap-1">
                            <UserCheck className="h-4 w-4" />
                            Approve
                          </Button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-8">
                <h3 className="text-lg font-medium mb-4">Tenants</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Unit</th>
                        <th className="py-3 px-4">Owner</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4">Sarah Johnson</td>
                        <td className="py-3 px-4">tenant@example.com</td>
                        <td className="py-3 px-4">103</td>
                        <td className="py-3 px-4">Emma Davis</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Active</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-red-500 flex items-center gap-1">
                              <UserMinus className="h-4 w-4" />
                              Remove
                            </Button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="board">
          <Card>
            <CardHeader>
              <CardTitle>Board Management</CardTitle>
              <CardDescription>
                Manage board members and their roles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-end mb-4">
                <Button className="bg-terracotta hover:bg-terracotta/90">
                  Add Board Member
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="py-3 px-4">Name</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Position</th>
                      <th className="py-3 px-4">Term Start</th>
                      <th className="py-3 px-4">Term End</th>
                      <th className="py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3 px-4">Michael Wong</td>
                      <td className="py-3 px-4">board@example.com</td>
                      <td className="py-3 px-4">President</td>
                      <td className="py-3 px-4">Jan 1, 2025</td>
                      <td className="py-3 px-4">Dec 31, 2026</td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">Edit</Button>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">Jennifer Lee</td>
                      <td className="py-3 px-4">jennifer@example.com</td>
                      <td className="py-3 px-4">Treasurer</td>
                      <td className="py-3 px-4">Jan 1, 2025</td>
                      <td className="py-3 px-4">Dec 31, 2026</td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">Edit</Button>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4">David Kim</td>
                      <td className="py-3 px-4">david@example.com</td>
                      <td className="py-3 px-4">Secretary</td>
                      <td className="py-3 px-4">Jan 1, 2025</td>
                      <td className="py-3 px-4">Dec 31, 2026</td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">Edit</Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Board Elections</CardTitle>
                    <CardDescription>
                      Manage upcoming and past board elections
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      The next board election is scheduled for December 2026.
                      Use this section to prepare for elections, manage candidates, and conduct the voting process.
                    </p>
                    
                    <Button className="mt-2 bg-terracotta hover:bg-terracotta/90">
                      Schedule Election
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityPage;
