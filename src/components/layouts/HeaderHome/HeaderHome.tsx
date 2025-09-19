import React, { useContext, useEffect } from 'react';
import TextHeader from '../../ui/HeaderHome/TextHeader';
import HeaderWrapper from './HeaderWrapper';
import OutlineButton from '@/components/ui/HeaderHome/OutlineButton';
import { useSignOut } from '@/hooks/authHooks';
import useLocalStorage from '@/hooks/useLocalStorage';
import { Session } from '@supabase/supabase-js';
import {store} from '@/store';
interface HeaderHomeProps {
  children?: React.ReactNode; 
}

const HeaderHome = ({ children }: HeaderHomeProps) => {
  const { state } = useContext(store);
  const  showSettings = state.ui.showSettings;
  const { signOut, signOutStatus } = useSignOut();
  const [localStorageUser] = useLocalStorage<Session | null>('sb-xnpkzkrhotpcyaddxxoe-auth-token', null);

  const handleMonitorMode = () => {
    window.location.href = `${import.meta.env.VITE_BENCHER_APP_URL}?session=monitor&refresh_token=${state.user.sessionUser.refresh_token}`;
  }

  const handleSignOut = () => {
    signOut();
  }

  useEffect(() => {
    if (signOutStatus === 'success') {
      window.location.href = `${import.meta.env.VITE_BENCHER_APP_URL}?session=logout&refresh_token=${state.user.sessionUser}`;
    }
  }, [signOutStatus, localStorageUser, state]);

  return (
    <div className={'flex flex-col'}>
      <TextHeader />
      <HeaderWrapper />
      <div className=''>
        {showSettings && (
          <div className='flex flex-wrap justify-end w-full py-16 border-black border-y-2 bg-pattern-graph gap-7'>
            {
              state.user.sessionUser.user.user_metadata.role === 'monitor' && (
                <OutlineButton onClick={handleMonitorMode}>Modo Monitor</OutlineButton>
              )
            }
            <OutlineButton onClick={handleSignOut} disabled={signOutStatus === 'sending'}>
              Cerrar Sesión
            </OutlineButton>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};

export default HeaderHome;
