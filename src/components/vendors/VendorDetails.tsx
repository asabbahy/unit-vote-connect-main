
import { useState } from 'react';
import { useCommunity } from '@/context/CommunityContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import VendorHeader from './VendorHeader';
import VendorInfoCard from './VendorInfoCard';
import ContractItem from './ContractItem';
import VendorServicesList from './VendorServicesList';

interface VendorDetailsProps {
  vendorId: string;
  onBack: () => void;
}

const VendorDetails = ({ vendorId, onBack }: VendorDetailsProps) => {
  const { getVendorById, getVendorContracts, getVendorServices, updateVendorStatus } = useCommunity();
  const { toast } = useToast();
  const vendor = getVendorById(vendorId);
  const contracts = getVendorContracts(vendorId);
  const services = getVendorServices(vendorId);
  const [activeTab, setActiveTab] = useState<string>("contracts");

  if (!vendor) return null;

  const handleStatusChange = (status: 'active' | 'pending' | 'inactive') => {
    updateVendorStatus(vendorId, status);
    toast({
      title: "Vendor status updated",
      description: `${vendor.name} is now ${status}`,
    });
  };

  return (
    <div className="space-y-6">
      <VendorHeader vendor={vendor} onBack={onBack} />
      <VendorInfoCard vendor={vendor} onStatusChange={handleStatusChange} />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
        </TabsList>
        <TabsContent value="contracts" className="mt-4">
          <div className="space-y-4">
            {contracts.length > 0 ? (
              contracts.map(contract => (
                <ContractItem key={contract.id} contract={contract} />
              ))
            ) : (
              <p className="text-center text-muted-foreground py-4">No contracts found</p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="services" className="mt-4">
          <VendorServicesList services={services} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VendorDetails;
