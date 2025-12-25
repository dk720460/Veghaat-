import React from 'react';

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex justify-center">
      {/* Removed overflow-hidden to allow sticky headers to work perfectly */}
      <div className="w-full min-h-screen relative flex flex-col">
        {children}
      </div>
    </div>
  );
};