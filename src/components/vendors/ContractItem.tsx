
import { DollarSign, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { VendorContract } from '@/models/community';
import VendorStatusIcon from './VendorStatusIcon';

interface ContractItemProps {
  contract: VendorContract;
}

const ContractItem = ({ contract }: ContractItemProps) => {
  return (
    <Card className="mb-4">
      <CardHeader className="pb-2">
        <div className="flex justify-between">
          <CardTitle className="text-lg">{contract.title}</CardTitle>
          <VendorStatusIcon status={contract.status} showText={true} />
        </div>
        <CardDescription>
          {new Date(contract.startDate).toLocaleDateString()} - 
          {new Date(contract.endDate).toLocaleDateString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-sm text-muted-foreground mb-2">{contract.description}</p>
        <div className="flex items-center gap-2 font-medium">
          <DollarSign className="h-4 w-4" />
          <span>${contract.amount.toLocaleString()}</span>
        </div>
      </CardContent>
      {contract.documents && contract.documents.length > 0 && (
        <CardFooter className="pt-0">
          <div className="flex items-center gap-2 text-sm text-blue-600">
            <FileText className="h-4 w-4" />
            <span>{contract.documents[0]}</span>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default ContractItem;
