import { Budget, Community, Transaction, Unit, Vendor, VendorContract, VendorService, Vote } from '../models/community';

// Mock data for MVP
export const MOCK_COMMUNITY: Community = {
  id: 'c1',
  name: 'Sunset Heights',
  address: '123 Palm Avenue, Miami, FL',
  totalUnits: 5,
  budget: 120000,
  actualSpent: 98000,
  outstandingDues: 15000,
};

export const MOCK_UNITS: Unit[] = [
  { id: '101', number: '101', sqMeters: 75, votingWeight: 0.15, communalChargeRate: 0.15, ownerId: '1', balance: -300 },
  { id: '102', number: '102', sqMeters: 75, votingWeight: 0.15, communalChargeRate: 0.15, ownerId: '1', balance: 150 },
  { id: '103', number: '103', sqMeters: 100, votingWeight: 0.2, communalChargeRate: 0.2, ownerId: '4', tenantId: '2', balance: 0 },
  { id: '104', number: '104', sqMeters: 125, votingWeight: 0.25, communalChargeRate: 0.25, ownerId: '3', balance: -750 },
  { id: '105', number: '105', sqMeters: 125, votingWeight: 0.25, communalChargeRate: 0.25, ownerId: '5', balance: 500 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', unitId: '101', amount: -300, type: 'charge', description: 'Q2 2025 Maintenance Fee', date: '2025-04-01' },
  { id: 't2', unitId: '102', amount: -300, type: 'charge', description: 'Q2 2025 Maintenance Fee', date: '2025-04-01' },
  { id: 't3', unitId: '102', amount: 450, type: 'payment', description: 'Payment Received', date: '2025-04-03' },
  { id: 't4', unitId: '103', amount: -400, type: 'charge', description: 'Q2 2025 Maintenance Fee', date: '2025-04-01' },
  { id: 't5', unitId: '103', amount: 400, type: 'payment', description: 'Payment Received', date: '2025-04-02' },
  { id: 't6', unitId: '104', amount: -500, type: 'charge', description: 'Q2 2025 Maintenance Fee', date: '2025-04-01' },
  { id: 't7', unitId: '104', amount: -250, type: 'charge', description: 'Special Assessment', date: '2025-03-15' },
  { id: 't8', unitId: '105', amount: -500, type: 'charge', description: 'Q2 2025 Maintenance Fee', date: '2025-04-01' },
  { id: 't9', unitId: '105', amount: 1000, type: 'payment', description: 'Payment Received', date: '2025-03-30' },
];

export const MOCK_BUDGETS: Budget[] = [
  {
    id: 'b1',
    year: 2025,
    totalAmount: 120000,
    categories: [
      { name: 'Maintenance', amount: 60000 },
      { name: 'Utilities', amount: 30000 },
      { name: 'Insurance', amount: 20000 },
      { name: 'Reserve Fund', amount: 10000 },
    ],
    status: 'voting',
    votesFor: 0.60,
    votesAgainst: 0.15,
  },
  {
    id: 'b2',
    year: 2024,
    totalAmount: 110000,
    categories: [
      { name: 'Maintenance', amount: 55000 },
      { name: 'Utilities', amount: 25000 },
      { name: 'Insurance', amount: 20000 },
      { name: 'Reserve Fund', amount: 10000 },
    ],
    status: 'approved',
    votesFor: 0.8,
    votesAgainst: 0.1,
  }
];

export const MOCK_VOTES: Vote[] = [
  {
    id: 'v1',
    title: '2025 Annual Budget Approval',
    description: 'Vote to approve the proposed budget for the 2025 fiscal year.',
    budgetId: 'b1',
    startDate: '2025-03-15',
    endDate: '2025-04-15',
    status: 'open',
    votesFor: 0,
    votesAgainst: 0,
  },
  {
    id: 'v2',
    title: 'Pool Renovation Proposal',
    description: 'Approve the proposal to renovate the community pool area.',
    startDate: '2025-03-01',
    endDate: '2025-04-01',
    status: 'closed',
    votesFor: 0.75,
    votesAgainst: 0.15,
    results: {
      yes: 0.75,
      no: 0.15,
    }
  }
];

// Mock vendors
export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v1',
    name: 'Greenscape Landscaping',
    contactName: 'Michael Green',
    email: 'michael@greenscape.com',
    phone: '(305) 555-1234',
    address: '456 Garden Blvd, Miami, FL',
    services: ['Landscaping', 'Lawn Maintenance', 'Tree Trimming'],
    status: 'active',
    contractStart: '2024-01-01',
    contractEnd: '2025-12-31',
    rating: 4.8,
  },
  {
    id: 'v2',
    name: 'Aqua Pool Services',
    contactName: 'Sarah Waters',
    email: 'sarah@aquapools.com',
    phone: '(305) 555-5678',
    address: '789 Beach Drive, Miami, FL',
    services: ['Pool Maintenance', 'Pool Repairs', 'Chemical Treatment'],
    status: 'active',
    contractStart: '2024-03-15',
    contractEnd: '2025-03-14',
    rating: 4.5,
  },
  {
    id: 'v3',
    name: 'Secure Systems',
    contactName: 'John Lock',
    email: 'john@securesystems.com',
    phone: '(305) 555-9012',
    address: '101 Safety Street, Miami, FL',
    services: ['Security Systems', 'Camera Installation', 'Access Control'],
    status: 'pending',
    rating: 4.2,
  },
  {
    id: 'v4',
    name: 'Elite Cleaning',
    contactName: 'Maria Sanchez',
    email: 'maria@elitecleaning.com',
    phone: '(305) 555-3456',
    address: '202 Sparkle Ave, Miami, FL',
    services: ['Common Area Cleaning', 'Janitorial Services', 'Window Cleaning'],
    status: 'inactive',
    contractStart: '2023-01-01',
    contractEnd: '2023-12-31',
    rating: 3.9,
  },
];

// Mock vendor contracts
export const MOCK_VENDOR_CONTRACTS: VendorContract[] = [
  {
    id: 'vc1',
    vendorId: 'v1',
    title: 'Annual Landscaping Maintenance',
    description: 'Weekly lawn maintenance, monthly tree trimming, and seasonal plantings for all common areas.',
    amount: 24000,
    startDate: '2024-01-01',
    endDate: '2025-12-31',
    status: 'active',
    documents: ['contract_v1_2024.pdf'],
  },
  {
    id: 'vc2',
    vendorId: 'v2',
    title: 'Pool Maintenance Contract',
    description: 'Tri-weekly pool cleaning, chemical balancing, and equipment inspection.',
    amount: 18000,
    startDate: '2024-03-15',
    endDate: '2025-03-14',
    status: 'active',
    documents: ['pool_contract_2024.pdf'],
  },
  {
    id: 'vc3',
    vendorId: 'v4',
    title: 'Common Area Cleaning',
    description: 'Daily cleaning of lobbies, hallways, and common areas.',
    amount: 36000,
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    status: 'completed',
    documents: ['cleaning_contract_2023.pdf'],
  },
];

// Mock vendor services
export const MOCK_VENDOR_SERVICES: VendorService[] = [
  {
    id: 'vs1',
    vendorId: 'v1',
    contractId: 'vc1',
    title: 'Spring Planting',
    description: 'Installation of seasonal flowers and plants in all common areas.',
    date: '2025-04-15',
    cost: 2500,
    status: 'scheduled',
  },
  {
    id: 'vs2',
    vendorId: 'v2',
    contractId: 'vc2',
    title: 'Pool Filter Replacement',
    description: 'Replacement of pool filters and cleaning of pump system.',
    date: '2025-03-30',
    cost: 1200,
    status: 'completed',
    notes: 'Replaced filters and cleaned pump system. Recommended upgrading pump next year.',
  },
  {
    id: 'vs3',
    vendorId: 'v1',
    contractId: 'vc1',
    title: 'Emergency Tree Removal',
    description: 'Removal of damaged tree near Building C after storm.',
    date: '2025-02-10',
    cost: 1800,
    status: 'completed',
    notes: 'Tree successfully removed. Area cleaned and restored.',
  },
  {
    id: 'vs4',
    vendorId: 'v3',
    title: 'Security System Assessment',
    description: 'Assessment of current security systems and recommendations for upgrades.',
    date: '2025-04-20',
    cost: 500,
    status: 'scheduled',
  },
];
