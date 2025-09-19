import React, {useState, useContext, useEffect} from 'react';
import { store } from '@/store';
import { cn } from '@/lib/utils';


interface TopTextProps {
  children?: React.ReactNode;
}

const TopText = ({ children }: TopTextProps) => {
  const [filterClass, setFilterClass] = useState<string>('');
  const { state } = useContext(store);
  const ShowSleep = state.ui.showSleep;

  useEffect(() => {
    if (ShowSleep === true) {
      setFilterClass('text-gray-400');
    }
    else {
      setFilterClass('');
    }
  }, [ShowSleep]);

  return (
      <div className={cn('w-41 h-10 text-base font-ibm-plex-mono break-words whitespace-normal', filterClass)}>
        {children}
        SOLICITAR PERMISO
      </div>
  );
};

export default TopText;