import React from 'react';
import { useParams } from 'react-router-dom';
import VendorDetailsPage from './vendors/VendorDetailsPage';
import VendorListPage from './vendors/VendorListPage';

const Vendors = () => {
  const params = useParams();
  const vendorId = params.id;
  
  // If a specific vendor is selected, show vendor details
  if (vendorId) {
    return <VendorDetailsPage />;
  }

  // Otherwise show the vendor list
  return <VendorListPage />;
};

export default Vendors;
