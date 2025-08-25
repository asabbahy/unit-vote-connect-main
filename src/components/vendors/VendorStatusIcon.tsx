
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface VendorStatusIconProps {
  status: string;
  showText?: boolean;
  className?: string;
}

const VendorStatusIcon = ({ status, showText = false, className = '' }: VendorStatusIconProps) => {
  let icon;
  if (status === 'active' || status === 'completed') {
    icon = <CheckCircle className={`h-5 w-5 text-green-500 ${className}`} />;
  } else if (status === 'pending' || status === 'scheduled') {
    icon = <Clock className={`h-5 w-5 text-amber-500 ${className}`} />;
  } else {
    // Changed from text-red-500 to text-white for better visibility
    icon = <XCircle className={`h-5 w-5 text-white ${className}`} />;
  }

  if (!showText) return icon;
  
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className="capitalize text-sm">{status}</span>
    </div>
  );
};

export default VendorStatusIcon;
