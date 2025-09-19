import React, { useState, useContext } from 'react';
import { cn } from '@/lib/utils';
import IconsHeader from '../../ui/HeaderHome/IconsHeader';
import AlertQR from '@/components/ui/BodyHome/AlertQR';
import {store} from '@/store';

interface IconsWrapperProps {
  children?: React.ReactNode;
}


const IconsWrapper = ({ children }: IconsWrapperProps) => {
  const { state, dispatch } = useContext(store);
  const  showSettings = state.ui.showSettings;
  const [showQR, setShowQR] = useState<boolean>(false);

  const handleQR = () => {
    setShowQR(!showQR);
  };

  const handleCloseQR = () => {
    setShowQR(false);
  };

  const handleShowSettings = () => {
    dispatch({ type: 'SET_SHOWSETTINGS', payload: !showSettings });
  };

  return (
    <div className={cn('flex flex-row mt-1 mb-1')}>
      <IconsHeader className="mr-4" onClick={handleQR} image='/images/qr.png'/>
      <IconsHeader image='/images/settings.png' onClick={handleShowSettings}/>
      {showQR && <AlertQR show={showQR} onClose={handleCloseQR} />}
      {children}
    </div>
  );
};

export default IconsWrapper;
