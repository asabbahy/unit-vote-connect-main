
// Define interfaces for our data structures
export interface Unit {
  id: string;
  number: string;
  sqMeters: number;
  votingWeight: number;
  communalChargeRate: number;
  ownerId: string;
  tenantId?: string;
  balance: number;
}

export interface Community {
  id: string;
  name: string;
  address: string;
  totalUnits: number;
  budget: number;
  actualSpent: number;
  outstandingDues: number;
}

export interface Transaction {
  id: string;
  unitId: string;
  amount: number;
  type: 'charge' | 'payment';
  description: string;
  date: string;
}

export interface Budget {
  id: string;
  year: number;
  totalAmount: number;
  categories: {
    name: string;
    amount: number;
  }[];
  status: 'draft' | 'voting' | 'approved' | 'rejected';
  votesFor: number;
  votesAgainst: number;
}

export interface Vote {
  id: string;
  title: string;
  description: string;
  budgetId?: string;
  startDate: string;
  endDate: string;
  status: 'open' | 'closed';
  votesFor?: number;
  votesAgainst?: number;
  results?: {
    yes: number;
    no: number;
  };
}

// Vendor-related interfaces
export interface Vendor {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  services: string[];
  status: 'active' | 'pending' | 'inactive';
  contractStart?: string;
  contractEnd?: string;
  rating?: number;
}

export interface VendorContract {
  id: string;
  vendorId: string;
  title: string;
  description: string;
  amount: number;
  startDate: string;
  endDate: string;
  status: 'draft' | 'active' | 'completed' | 'terminated';
  documents?: string[];
}

export interface VendorService {
  id: string;
  vendorId: string;
  contractId?: string;
  title: string;
  description: string;
  date: string;
  cost: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}
