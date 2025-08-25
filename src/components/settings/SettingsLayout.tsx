import React, { ReactNode } from 'react';
interface SettingsLayoutProps {
  children: ReactNode;
}
export const SettingsLayout: React.FC<SettingsLayoutProps> = ({
  children
}) => {
  return <div className="container max-w-8xl mx-auto">
      <h1 className="text-3xl font-bold mb-1">Settings</h1>
      <p className="text-muted-foreground mb-6">
        Configure community settings and preferences
      </p>
      
      <div className="flex-1">
        {children}
      </div>
    </div>;
};