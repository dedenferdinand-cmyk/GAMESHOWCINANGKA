import React from 'react';

interface IndonesianFlagProps {
  className?: string;
}

export const IndonesianFlag: React.FC<IndonesianFlagProps> = ({ className = "w-7 h-4 sm:w-8 sm:h-5" }) => {
  return (
    <span 
      className={`inline-flex flex-col overflow-hidden rounded-[3px] border border-slate-700/80 shadow-md flex-shrink-0 ${className}`} 
      title="Bendera Indonesia"
    >
      <span className="h-1/2 w-full bg-red-600" />
      <span className="h-1/2 w-full bg-white" />
    </span>
  );
};
