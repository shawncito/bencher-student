import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../button';

interface LogOutButtonProps {
    children?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
}

const OutlineButton = ({ children, onClick, disabled }: LogOutButtonProps) => {

  return (
    <div className={cn(' flex mr-8 justify-end rounded-xl ')}>
      <Button onClick={onClick} className={'px-1 bg-white text-xs w-26 h-8 uppercase'} variant={"noShadow"} size={'lg'} disabled={disabled}>
        {children}
      </Button>
    </div>
  );
};

export default OutlineButton;