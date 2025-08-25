
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface EmptyReserveStateProps {
  onCreateClick: () => void;
}

const EmptyReserveState: React.FC<EmptyReserveStateProps> = ({ onCreateClick }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <p className="text-gray-500 mb-4">
        No reserve funds have been created yet.
      </p>
      <Button onClick={onCreateClick} className="bg-terracotta hover:bg-terracotta/90">
        <Plus size={16} className="mr-2" /> Create Reserve Fund
      </Button>
    </div>
  );
};

export default EmptyReserveState;
