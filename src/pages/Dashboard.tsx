
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '../context/AuthContext';
import { useCommunity } from '../context/CommunityContext';
import { CalendarClock, ChevronRight, DollarSign, LineChart, Vote, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { 
    getUserUnits, 
    getUnitTransactions, 
    getActiveVotes,
    community, 
    getLatestBudget,
    getCommunityTransactions
  } = useCommunity();
  const navigate = useNavigate();
  
  const units = getUserUnits();
  const activeVotes = getActiveVotes();
  const latestBudget = getLatestBudget();

  // Determine if the user is a board member
  const isBoard = user?.role === 'board';
  
  // Calculate total balance for homeowner (sum of all unit balances)
  const totalBalance = units.reduce((sum, unit) => sum + unit.balance, 0);

  // For board members - calculate community financial summary
  const communityTransactions = isBoard ? getCommunityTransactions() : [];
  const totalPaid = isBoard 
    ? communityTransactions
        .filter(t => t.type === 'payment')
        .reduce((sum, t) => sum + t.amount, 0)
    : 0;
  
  return (
    <div className="container max-w-6xl mx-auto">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold mb-1">
          Welcome, {user?.name}
        </h1>
        <p className="text-muted-foreground mb-6">
          {isBoard 
            ? 'Here\'s an overview of your community'
            : 'Here\'s an overview of your property'
          }
        </p>
        
        {/* Main Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Unit/Financial Overview Card */}
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-terracotta" />
                {isBoard ? 'Financial Summary' : 'Balance Summary'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isBoard ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Total Budget:</span>
                    <span className="font-medium">${community?.budget.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Spent YTD:</span>
                    <span className="font-medium">${community?.actualSpent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Outstanding Dues:</span>
                    <span className="font-medium text-red-500">${community?.outstandingDues.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Total Collected:</span>
                    <span className="font-medium text-green-600">${totalPaid.toLocaleString()}</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Current Balance:</span>
                    <span className={totalBalance >= 0 ? 'balance-positive' : 'balance-negative'}>
                      ${Math.abs(totalBalance).toLocaleString()}
                      {totalBalance >= 0 ? ' Credit' : ' Due'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Units Owned:</span>
                    <span className="font-medium">{units.length}</span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-4">
                    Your next payment is due on May 1, 2025
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => navigate('/financials')}>
                <span>View {isBoard ? 'Full Financial Report' : 'Statement'}</span>
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>

          {/* Voting Card */}
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Vote className="h-5 w-5 text-terracotta" />
                Open Votes
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeVotes.length > 0 ? (
                <div className="space-y-4">
                  {activeVotes.map(vote => (
                    <div key={vote.id} className="border-b pb-2 last:border-0">
                      <h3 className="font-medium">{vote.title}</h3>
                      <p className="text-sm text-muted-foreground">{vote.description?.substring(0, 60)}...</p>
                      <div className="text-sm mt-1">
                        <span className="text-amber-600">Closing: {new Date(vote.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  No open votes at this time
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => navigate('/voting')}>
                <span>{activeVotes.length > 0 ? 'Cast Your Vote' : 'View Past Votes'}</span>
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>

          {/* Budget or Calendar Card */}
          <Card className="card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                {isBoard ? (
                  <>
                    <LineChart className="h-5 w-5 text-terracotta" />
                    Budget Overview
                  </>
                ) : (
                  <>
                    <CalendarClock className="h-5 w-5 text-terracotta" />
                    Upcoming Events
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isBoard ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Current Budget:</span>
                    <span className="font-medium">${latestBudget?.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Status:</span>
                    <span className="capitalize font-medium">
                      {latestBudget?.status === 'voting' ? (
                        <span className="text-amber-600">Voting in Progress</span>
                      ) : (
                        latestBudget?.status
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Votes For:</span>
                    <span className="font-medium">{(latestBudget?.votesFor || 0) * 100}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Votes Against:</span>
                    <span className="font-medium">{(latestBudget?.votesAgainst || 0) * 100}%</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="border-b pb-2">
                    <h3 className="font-medium">Annual Members Meeting</h3>
                    <p className="text-sm text-muted-foreground">April 20, 2025 at 7:00 PM</p>
                  </div>
                  <div className="border-b pb-2">
                    <h3 className="font-medium">Pool Maintenance</h3>
                    <p className="text-sm text-muted-foreground">April 25-26, 2025 (Pool Closed)</p>
                  </div>
                  <div>
                    <h3 className="font-medium">Summer BBQ</h3>
                    <p className="text-sm text-muted-foreground">May 15, 2025 at 4:00 PM</p>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => navigate(isBoard ? '/financials' : '/calendar')}>
                <span>{isBoard ? 'Manage Budget' : 'View Calendar'}</span>
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Secondary Dashboard Cards */}
        {isBoard && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-terracotta" />
                  Community Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Total Units:</span>
                    <span className="font-medium">{community?.totalUnits}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Units with Dues Owed:</span>
                    <span className="font-medium">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Voting Participation:</span>
                    <span className="font-medium">75%</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" onClick={() => navigate('/community')}>
                  <span>Manage Community</span>
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
        
        {/* Units Overview for homeowners */}
        {!isBoard && units.length > 0 && (
          <div className="mt-4">
            <h2 className="text-xl font-semibold mb-4">Your Units</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {units.map(unit => (
                <Card key={unit.id} className="card-hover">
                  <CardHeader className="pb-2">
                    <CardTitle>Unit {unit.number}</CardTitle>
                    <CardDescription>{unit.sqMeters} sq. meters</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span>Balance:</span>
                        <span className={unit.balance >= 0 ? 'balance-positive' : 'balance-negative'}>
                          ${Math.abs(unit.balance).toLocaleString()}
                          {unit.balance >= 0 ? ' Credit' : ' Due'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Voting Weight:</span>
                        <span className="font-medium">{(unit.votingWeight * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
