
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm p-4 text-center sticky top-0 z-10 shadow-lg">
      <h1 className="text-2xl font-bold text-red-500">Emergency SOS Alerter</h1>
      <p className="text-sm text-gray-400">Your one-touch safety companion</p>
    </header>
  );
};

export default Header;
