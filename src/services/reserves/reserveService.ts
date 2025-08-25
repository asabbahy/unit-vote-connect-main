
import { Reserve } from '../../models/financial';

const mockReserves: Reserve[] = [
  {
    id: '1',
    name: 'Roof Replacement',
    linked_account_code: '60100',
    target_amount: 100000,
    current_balance: 45000,
    community_id: '123',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Exterior Painting',
    linked_account_code: '60200',
    target_amount: 50000,
    current_balance: 20000,
    community_id: '123',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// Reserves - using mock data for now
export async function getReserves(communityId?: string): Promise<Reserve[]> {
  if (communityId) {
    return mockReserves.filter(r => r.community_id === communityId);
  }
  return mockReserves;
}
