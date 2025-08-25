
import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCommunity } from '@/context/CommunityContext';
import VendorViewToggle from '@/components/vendors/VendorViewToggle';
import VendorTable from '@/components/vendors/VendorTable';
import AddVendorDialog from '@/components/vendors/AddVendorDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const VendorListPage = () => {
  const { getVendors, updateVendorStatus, addVendor } = useCommunity();
  const [view, setView] = useState<'list' | 'table'>('list');
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Get status from URL or default to 'all'
  const statusFilter = (searchParams.get('status') as 'all' | 'active' | 'pending' | 'inactive') || 'all';
  
  const vendors = getVendors();
  const activeVendors = getVendors('active');
  const pendingVendors = getVendors('pending');
  const inactiveVendors = getVendors('inactive');

  const handleAddVendor = (vendorData) => {
    const newVendor = addVendor(vendorData);
    
    toast({
      title: "Vendor request submitted",
      description: "The vendor request has been submitted for review.",
    });
  };

  const handleUpdateVendorStatus = (vendorId, status) => {
    updateVendorStatus(vendorId, status);
  };

  // Handle tab change to update URL
  const handleTabChange = (value) => {
    navigate(`/vendors?status=${value}`);
  };

  // Navigate to vendor details
  const handleViewVendorDetails = (id) => {
    navigate(`/vendors/${id}`);
  };

  return (
    <div className="container max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Vendors</h1>
          <p className="text-muted-foreground">Manage community service providers</p>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <VendorViewToggle view={view} onViewChange={setView} />
          <AddVendorDialog onSubmit={handleAddVendor} />
        </div>
      </div>

      <Tabs value={statusFilter} onValueChange={handleTabChange} className="mb-6">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all">
          <VendorTable 
            vendors={vendors} 
            onViewDetails={handleViewVendorDetails}
            view={view}
            onUpdateStatus={handleUpdateVendorStatus}
          />
          {vendors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No vendors found</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="active">
          <VendorTable 
            vendors={activeVendors} 
            onViewDetails={handleViewVendorDetails}
            view={view}
            onUpdateStatus={handleUpdateVendorStatus}
          />
          {activeVendors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No active vendors found</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="pending">
          <VendorTable 
            vendors={pendingVendors} 
            onViewDetails={handleViewVendorDetails}
            view={view}
            onUpdateStatus={handleUpdateVendorStatus}
          />
          {pendingVendors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No pending vendors found</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="inactive">
          <VendorTable 
            vendors={inactiveVendors} 
            onViewDetails={handleViewVendorDetails}
            view={view}
            onUpdateStatus={handleUpdateVendorStatus}
          />
          {inactiveVendors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No inactive vendors found</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VendorListPage;
