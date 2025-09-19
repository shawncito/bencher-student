import React from 'react';

const LoadingOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#ffdd00] bg-opacity-85 z-[9999]">
      <div className="text-6xl animate-pulse font-righteous">
        STAMP
      </div>
    </div>
  );
}

export default LoadingOverlay;
