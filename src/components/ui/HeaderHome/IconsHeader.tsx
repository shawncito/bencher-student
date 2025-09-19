import React from 'react';
import { cn } from '@/lib/utils';

interface IconsHeaderProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  image?: string;
}

const IconsHeader = ({ children, className, onClick, image }: IconsHeaderProps) => {
  return (
    <div className={cn('mt-1 mb-1 default-styles flex items-center justify-center', className)} onClick= {onClick}>
      <button className={cn("w-8 h-8 rounded-full bg-gray-200 flex justify-center items-center")}>
      {image && <img src={image} alt="QR" className="w-5 h-5 object-cover" />}
      </button>
      {children}
    </div>
  );
};

export default IconsHeader;
