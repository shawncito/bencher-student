import React from 'react';
import { cn } from '@/lib/utils';
import IconsWrapper from './IconsWrapper';
import ImageHeader from '../../ui/HeaderHome/ImageHeader';
import BugReport from './reportbugs'; 

interface HeaderWrapperProps {
  children?: React.ReactNode;
}

const HeaderWrapper = ({ children }: HeaderWrapperProps) => {
  return (
    <div className={cn('flex flex-row items-center justify-center mb-4')}>
      <BugReport /> 
      <ImageHeader />
      <IconsWrapper />
      {children}
    </div>
  );
};

export default HeaderWrapper;
