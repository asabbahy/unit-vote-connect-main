
import React from 'react';
import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

const AccountsTableHeader: React.FC = () => {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="w-[200px]">Code</TableHead>
        <TableHead className="w-[200px]">Name</TableHead>
        <TableHead className="w-[200px]">Category</TableHead>
        <TableHead className="w-[100px] text-center">Reserve</TableHead>
        <TableHead className="w-[100px] text-right">Actions</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default AccountsTableHeader;
