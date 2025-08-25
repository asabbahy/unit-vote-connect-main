
import React from 'react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { User } from '@/context/AuthContext';

interface UserProfileProps {
  user: User | null;
  onLogout: () => void;
}

const UserProfile = ({ user, onLogout }: UserProfileProps) => {
  if (!user) return null;

  return (
    <div className="border-t border-gray-200 pt-4 mt-4">
      <div className="flex items-center mb-4">
        <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-terracotta font-medium mr-3">
          {user.email?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="text-sm font-medium">{user.email}</div>
          <div className="text-xs text-gray-500 capitalize">{user.role}</div>
        </div>
      </div>
      <Button
        variant="outline"
        className="w-full flex items-center gap-2"
        onClick={onLogout}
      >
        <LogOut size={18} />
        Logout
      </Button>
    </div>
  );
};

export default UserProfile;
