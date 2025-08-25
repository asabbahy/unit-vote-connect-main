
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '../context/AuthContext';
import { useCommunity, Vote } from '../context/CommunityContext';
import { useToast } from '@/hooks/use-toast';
import { Check, X } from 'lucide-react';

const VotingPage = () => {
  const { user } = useAuth();
  const { getActiveVotes, votes, castVote, getUserUnits } = useCommunity();
  const { toast } = useToast();
  const [userVotes, setUserVotes] = useState<Record<string, 'yes' | 'no' | null>>({});
  const [isSubmitting, setIsSubmitting] = useState<Record<string, boolean>>({});

  const activeVotes = getActiveVotes();
  const closedVotes = votes.filter(vote => vote.status === 'closed');
  const isBoard = user?.role === 'board';
  const userUnits = getUserUnits();
  
  // Calculate user's total voting weight
  const totalVotingWeight = userUnits.reduce((sum, unit) => sum + unit.votingWeight, 0) * 100;
  
  const handleVote = async (voteId: string, decision: 'yes' | 'no') => {
    setIsSubmitting({ ...isSubmitting, [voteId]: true });
    
    try {
      // In a real app, this would call an API
      setUserVotes({ ...userVotes, [voteId]: decision });
      castVote(voteId, decision);
      
      toast({
        title: "Vote Submitted",
        description: `Your vote has been recorded. Thank you for participating!`,
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "There was a problem submitting your vote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting({ ...isSubmitting, [voteId]: false });
    }
  };

  const renderVoteCard = (vote: Vote, active: boolean) => {
    const hasVoted = userVotes[vote.id] !== undefined;
    const voteStatus = userVotes[vote.id];
    
    return (
      <Card key={vote.id} className="mb-6 card-hover">
        <CardHeader>
          <CardTitle>{vote.title}</CardTitle>
          <CardDescription>
            {active 
              ? `Voting ends on ${new Date(vote.endDate).toLocaleDateString()}`
              : `Voting ended on ${new Date(vote.endDate).toLocaleDateString()}`
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{vote.description}</p>
          
          {!active && vote.results && (
            <div className="mb-4 p-4 bg-muted rounded-md">
              <h4 className="font-medium mb-2">Results:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">In Favor</div>
                  <div className="text-lg font-medium text-green-600">{(vote.results.yes * 100).toFixed(0)}%</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Against</div>
                  <div className="text-lg font-medium text-red-500">{(vote.results.no * 100).toFixed(0)}%</div>
                </div>
              </div>
            </div>
          )}
          
          {active && (
            <div className="mb-4 p-4 bg-muted rounded-md">
              <h4 className="font-medium mb-2">Your Voting Power:</h4>
              <div className="text-lg font-medium">{totalVotingWeight.toFixed(0)}% of total votes</div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          {active ? (
            hasVoted ? (
              <div className="w-full p-2 bg-muted rounded-md text-center">
                You voted {voteStatus === 'yes' ? 'in favor of' : 'against'} this proposal.
              </div>
            ) : (
              <div className="w-full grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center gap-2 border-green-500 hover:bg-green-50"
                  onClick={() => handleVote(vote.id, 'yes')}
                  disabled={isSubmitting[vote.id]}
                >
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-green-700">Vote Yes</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center gap-2 border-red-500 hover:bg-red-50"
                  onClick={() => handleVote(vote.id, 'no')}
                  disabled={isSubmitting[vote.id]}
                >
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-red-700">Vote No</span>
                </Button>
              </div>
            )
          ) : (
            <div className="w-full p-2 bg-muted rounded-md text-center">
              {vote.results && vote.results.yes > vote.results.no 
                ? "This proposal was approved" 
                : "This proposal was rejected"}
            </div>
          )}
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="container max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Voting</h1>
      <p className="text-muted-foreground mb-6">
        {isBoard 
          ? 'Manage community votes and proposals'
          : 'Cast your vote on important community matters'
        }
      </p>
      
      <Tabs defaultValue="active" className="mb-6">
        <TabsList className="grid grid-cols-2 w-full max-w-xs mb-4">
          <TabsTrigger value="active">Active Votes</TabsTrigger>
          <TabsTrigger value="closed">Past Votes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active">
          {activeVotes.length > 0 ? (
            activeVotes.map(vote => renderVoteCard(vote, true))
          ) : (
            <div className="text-center py-12 bg-muted rounded-md">
              <p className="text-muted-foreground">No active votes at this time</p>
              {isBoard && (
                <Button className="mt-4">Create New Vote</Button>
              )}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="closed">
          {closedVotes.length > 0 ? (
            closedVotes.map(vote => renderVoteCard(vote, false))
          ) : (
            <div className="text-center py-12 bg-muted rounded-md">
              <p className="text-muted-foreground">No past votes available</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      {isBoard && (
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Create New Vote</CardTitle>
              <CardDescription>Propose a new vote for the community</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                From this section, board members can create new votes on budgets, 
                community proposals, or board elections.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-terracotta hover:bg-terracotta/90">
                Create New Vote
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
};

export default VotingPage;
