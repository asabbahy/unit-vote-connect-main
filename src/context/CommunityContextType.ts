
import { Budget, Community, Transaction, Unit, Vendor, VendorContract, VendorService, Vote } from '../models/community';

// Context type
export interface CommunityContextType {
  units: Unit[];
  community: Community | null;
  transactions: Transaction[];
  budgets: Budget[];
  votes: Vote[];
  vendors: Vendor[];
  vendorContracts: VendorContract[];
  vendorServices: VendorService[];
  getUserUnits: () => Unit[];
  getUnitById: (id: string) => Unit | undefined;
  getUnitTransactions: (unitId: string) => Transaction[];
  getCommunityTransactions: () => Transaction[];
  getActiveVotes: () => Vote[];
  getLatestBudget: () => Budget | undefined;
  castVote: (voteId: string, decision: 'yes' | 'no') => void;
  getVendors: (status?: 'active' | 'pending' | 'inactive') => Vendor[];
  getVendorById: (id: string) => Vendor | undefined;
  getVendorContracts: (vendorId?: string) => VendorContract[];
  getVendorServices: (vendorId?: string, status?: 'scheduled' | 'completed' | 'cancelled') => VendorService[];
  updateVendorStatus: (vendorId: string, status: 'active' | 'pending' | 'inactive') => void;
  addVendor: (vendorData: Omit<Vendor, 'id' | 'status' | 'rating'>) => Vendor;
}
