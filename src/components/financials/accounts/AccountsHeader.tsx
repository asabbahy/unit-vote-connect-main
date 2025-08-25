import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { FileSpreadsheet, Plus, Download, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
interface AccountsHeaderProps {
  showInactive: boolean;
  setShowInactive: (value: boolean) => void;
  onOpenCreateDialog: () => void;
  onOpenImportDialog: () => void;
  onExportAccounts: () => void;
}
const AccountsHeader: React.FC<AccountsHeaderProps> = ({
  showInactive,
  setShowInactive,
  onOpenCreateDialog,
  onOpenImportDialog,
  onExportAccounts
}) => {
  // Keep handler functions simple without parameters or event logic
  const handleOpenCreateDialog = () => {
    onOpenCreateDialog();
  };
  const handleOpenImportDialog = () => {
    onOpenImportDialog();
  };
  const handleExportAccounts = () => {
    onExportAccounts();
  };
  return <div className="flex items-center justify-between w-full">
      <div className="text-2xl font-bold">Chart of Accounts</div>
      <div className="flex items-center gap-2 ml-auto">
        <div className="flex items-center space-x-2 mx-[5px]">
          <Switch id="show-inactive" checked={showInactive} onCheckedChange={setShowInactive} />
          <Label htmlFor="show-inactive">Show Inactive Accounts</Label>
        </div>
        
        {/* Replace dropdown with direct buttons for better reliability */}
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleOpenCreateDialog} className="mx-[5px]">
            <Plus size={16} className="mr-2" /> New
          </Button>
          
          <Button variant="outline" onClick={handleOpenImportDialog} className="mx-[5px]">
            <FileSpreadsheet size={16} className="mr-2" /> Import
          </Button>
          
          <Button variant="outline" onClick={handleExportAccounts} className="mx-[5px]">
            <Download size={16} className="mr-2" /> Export
          </Button>
        </div>
      </div>
    </div>;
};
export default AccountsHeader;