
import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';
import { Budget, Community, Transaction, Unit, Vendor, VendorContract, VendorService, Vote } from '../models/community';
import { CommunityContextType } from './CommunityContextType';
import { 
  MOCK_BUDGETS, 
  MOCK_COMMUNITY, 
  MOCK_TRANSACTIONS, 
  MOCK_UNITS, 
  MOCK_VENDORS, 
  MOCK_VENDOR_CONTRACTS, 
  MOCK_VENDOR_SERVICES, 
  MOCK_VOTES 
} from '../data/mockData';

// Create the context
const CommunityContext = createContext<CommunityContextType | undefined>(undefined);

export const CommunityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [units, setUnits] = useState<Unit[]>(MOCK_UNITS);
  const [community] = useState<Community>(MOCK_COMMUNITY);
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [budgets] = useState<Budget[]>(MOCK_BUDGETS);
  const [votes, setVotes] = useState<Vote[]>(MOCK_VOTES);
  const [vendors, setVendors] = useState<Vendor[]>(MOCK_VENDORS);
  const [vendorContracts] = useState<VendorContract[]>(MOCK_VENDOR_CONTRACTS);
  const [vendorServices] = useState<VendorService[]>(MOCK_VENDOR_SERVICES);

  // Get units associated with logged-in user
  const getUserUnits = (): Unit[] => {
    if (!user || !user.unitIds) return [];
    return units.filter(unit => user.unitIds?.includes(unit.id));
  };

  // Get a specific unit by ID
  const getUnitById = (id: string): Unit | undefined => {
    return units.find(unit => unit.id === id);
  };

  // Get transactions for a specific unit
  const getUnitTransactions = (unitId: string): Transaction[] => {
    return transactions.filter(transaction => transaction.unitId === unitId);
  };

  // Get all community transactions (for board members)
  const getCommunityTransactions = (): Transaction[] => {
    return transactions;
  };

  // Get currently active votes
  const getActiveVotes = (): Vote[] => {
    return votes.filter(vote => vote.status === 'open');
  };

  // Get the latest budget
  const getLatestBudget = (): Budget | undefined => {
    return budgets.sort((a, b) => b.year - a.year)[0];
  };

  // Cast a vote on a specific voting item
  const castVote = (voteId: string, decision: 'yes' | 'no') => {
    // In a real app, this would call an API
    // For the MVP, we'll just update our state
    setVotes(currentVotes => 
      currentVotes.map(vote => {
        if (vote.id === voteId) {
          // Get user's voting weight
          const userUnits = getUserUnits();
          const votingWeight = userUnits.reduce((sum, unit) => sum + unit.votingWeight, 0);
          
          // Update vote with user's decision
          return {
            ...vote,
            votesFor: decision === 'yes' ? (vote.votesFor || 0) + votingWeight : (vote.votesFor || 0),
            votesAgainst: decision === 'no' ? (vote.votesAgainst || 0) + votingWeight : (vote.votesAgainst || 0),
          };
        }
        return vote;
      })
    );
  };

  // Add a new vendor
  const addVendor = (vendorData: Omit<Vendor, 'id' | 'status' | 'rating'>): Vendor => {
    const newVendor: Vendor = {
      ...vendorData,
      id: `vendor-${Date.now()}`, // Generate a simple unique ID
      status: 'pending', // New vendors start as pending
      rating: 0, // Default rating
    };

    setVendors(currentVendors => [...currentVendors, newVendor]);
    return newVendor;
  };

  // Get vendors with optional status filter
  const getVendors = (status?: 'active' | 'pending' | 'inactive'): Vendor[] => {
    if (!status) return vendors;
    return vendors.filter(vendor => vendor.status === status);
  };

  // Get a specific vendor by ID
  const getVendorById = (id: string): Vendor | undefined => {
    return vendors.find(vendor => vendor.id === id);
  };

  // Get vendor contracts with optional vendorId filter
  const getVendorContracts = (vendorId?: string): VendorContract[] => {
    if (!vendorId) return vendorContracts;
    return vendorContracts.filter(contract => contract.vendorId === vendorId);
  };

  // Get vendor services with optional filters
  const getVendorServices = (
    vendorId?: string, 
    status?: 'scheduled' | 'completed' | 'cancelled'
  ): VendorService[] => {
    let filteredServices = vendorServices;
    
    if (vendorId) {
      filteredServices = filteredServices.filter(service => service.vendorId === vendorId);
    }
    
    if (status) {
      filteredServices = filteredServices.filter(service => service.status === status);
    }
    
    return filteredServices;
  };

  // Update vendor status
  const updateVendorStatus = (vendorId: string, status: 'active' | 'pending' | 'inactive') => {
    setVendors(currentVendors => 
      currentVendors.map(vendor => {
        if (vendor.id === vendorId) {
          return {
            ...vendor,
            status,
          };
        }
        return vendor;
      })
    );
  };

  return (
    <CommunityContext.Provider value={{
      units,
      community,
      transactions,
      budgets,
      votes,
      vendors,
      vendorContracts,
      vendorServices,
      getUserUnits,
      getUnitById,
      getUnitTransactions,
      getCommunityTransactions,
      getActiveVotes,
      getLatestBudget,
      castVote,
      getVendors,
      getVendorById,
      getVendorContracts,
      getVendorServices,
      updateVendorStatus,
      addVendor,
    }}>
      {children}
    </CommunityContext.Provider>
  );
};

// Create and export the hook
export const useCommunity = (): CommunityContextType => {
  const context = useContext(CommunityContext);
  if (context === undefined) {
    throw new Error('useCommunity must be used within a CommunityProvider');
  }
  return context;
};

// Re-export our models for convenience
export type { 
  Unit, 
  Community, 
  Transaction, 
  Budget, 
  Vote, 
  Vendor, 
  VendorContract, 
  VendorService 
} from '../models/community';
