
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCommunity } from '@/context/CommunityContext';
import VendorDetails from '@/components/vendors/VendorDetails';

const VendorDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getVendorById } = useCommunity();
  
  // Check if vendor exists
  const vendor = getVendorById(id);
  
  if (!vendor) {
    return (
      <div className="container max-w-6xl mx-auto">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Vendor Not Found</h2>
          <p className="text-muted-foreground mb-4">The vendor you are looking for does not exist.</p>
          <button 
            className="text-blue-600 hover:underline" 
            onClick={() => navigate('/vendors')}
          >
            Return to vendors list
          </button>
        </div>
      </div>
    );
  }
  
  const handleBack = () => {
    navigate('/vendors');
  };

  return (
    <div className="container max-w-6xl mx-auto">
      <VendorDetails 
        vendorId={id} 
        onBack={handleBack} 
      />
    </div>
  );
};

export default VendorDetailsPage;
