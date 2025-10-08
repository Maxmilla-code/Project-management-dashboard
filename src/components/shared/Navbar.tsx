import React from 'react';

const Navbar = () => {
  return (
    <header className="bg-surface p-4 border-b border-border flex justify-between items-center">
      <h1 className="text-xl font-semibold text-text-primary">Projects</h1>
      <div className="flex items-center space-x-4">
        {/* User profile section */}
        <div className="text-text-primary">User Name</div>
      </div>
    </header>
  );
};

export default Navbar;