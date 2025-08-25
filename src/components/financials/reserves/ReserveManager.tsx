
import { useState, useEffect } from 'react';
import { Reserve, ChartOfAccount } from '../../../models/financial';
import { getReserves, getChartOfAccounts } from '../../../services/financialService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useCommunity } from '@/context/CommunityContext';
import { Plus } from 'lucide-react';
import { ReserveUtils } from './ReserveUtils';
import ReserveSummary from './ReserveSummary';
import ReserveList from './ReserveList';
import ReserveFormDialog from './ReserveFormDialog';
import EmptyReserveState from './EmptyReserveState';

interface ReserveFormValues {
  name: string;
  linked_account_code: string;
  target_amount: string;
  current_balance: string;
}

const ReserveManager = () => {
  const [reserves, setReserves] = useState<Reserve[]>([]);
  const [accounts, setAccounts] = useState<ChartOfAccount[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const { community } = useCommunity();
  const { toast } = useToast();
  
  const [formValues, setFormValues] = useState<ReserveFormValues>({
    name: '',
    linked_account_code: '',
    target_amount: '',
    current_balance: ''
  });
  
  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);
  
  const loadData = async () => {
    try {
      setIsLoading(true);
      await Promise.all([loadReserves(), loadAccounts()]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const loadReserves = async () => {
    try {
      const reservesData = await getReserves(community?.id);
      setReserves(reservesData);
    } catch (error) {
      console.error('Failed to load reserves:', error);
      toast({
        title: 'Error',
        description: 'Failed to load reserve funds',
        variant: 'destructive'
      });
    }
  };
  
  const loadAccounts = async () => {
    try {
      const accountsData = await getChartOfAccounts(true);
      // Only include reserve accounts for linking
      const reserveAccounts = accountsData.filter(account => account.is_reserve);
      setAccounts(reserveAccounts);
    } catch (error) {
      console.error('Failed to load accounts:', error);
      toast({
        title: 'Error',
        description: 'Failed to load accounts',
        variant: 'destructive'
      });
    }
  };
  
  const handleCreateReserve = async () => {
    try {
      const newReserve: Partial<Reserve> = {
        name: formValues.name,
        linked_account_code: formValues.linked_account_code,
        target_amount: parseFloat(formValues.target_amount),
        current_balance: parseFloat(formValues.current_balance) || 0,
        community_id: community?.id
      };
      
      // Mock creating a reserve since we're using mock data for now
      // This will be replaced with actual Supabase calls once the tables are created
      const mockReserve: Reserve = {
        ...newReserve as any,
        id: Math.random().toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      // Update the local state with the new reserve
      setReserves(prev => [...prev, mockReserve as Reserve]);
      
      toast({
        title: 'Reserve Fund Created',
        description: 'Reserve fund has been created successfully.'
      });
      
      setShowDialog(false);
      resetForm();
    } catch (error) {
      console.error('Failed to create reserve fund:', error);
      toast({
        title: 'Error',
        description: 'Failed to create reserve fund',
        variant: 'destructive'
      });
    }
  };
  
  const resetForm = () => {
    setFormValues({
      name: '',
      linked_account_code: '',
      target_amount: '',
      current_balance: ''
    });
  };
  
  // Calculate summary data
  const totalTargetAmount = reserves.reduce((sum, reserve) => sum + reserve.target_amount, 0);
  const totalCurrentBalance = reserves.reduce((sum, reserve) => sum + reserve.current_balance, 0);
  const overallFundingPercentage = ReserveUtils.calculateFundingPercentage(
    totalTargetAmount, 
    totalCurrentBalance
  );
  
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Reserve Funds</CardTitle>
          <CardDescription>
            Manage dedicated reserve funds for future expenses
          </CardDescription>
        </div>
        <Button onClick={() => setShowDialog(true)} className="bg-terracotta hover:bg-terracotta/90">
          <Plus size={16} className="mr-2" /> New Reserve Fund
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center py-8">Loading...</div>
        ) : reserves.length === 0 ? (
          <EmptyReserveState onCreateClick={() => setShowDialog(true)} />
        ) : (
          <div>
            <ReserveSummary 
              totalTargetAmount={totalTargetAmount}
              totalCurrentBalance={totalCurrentBalance}
              overallFundingPercentage={overallFundingPercentage}
            />
            
            <ReserveList reserves={reserves} accounts={accounts} />
          </div>
        )}
        
        <ReserveFormDialog
          isOpen={showDialog}
          onClose={() => setShowDialog(false)}
          formValues={formValues}
          setFormValues={setFormValues}
          accounts={accounts}
          onSave={handleCreateReserve}
        />
      </CardContent>
    </Card>
  );
};

export default ReserveManager;
