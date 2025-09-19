import React, {useEffect, useContext, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import { Button } from '../button';
import { cn } from '@/lib/utils';

interface PassButtonProps {
  children?: React.ReactNode;
}

const PassButton = ({ children }: PassButtonProps) => {
  const navigate = useNavigate();
  const { state } = useContext(store);
  const { passStudent } = state.ui;
  const SpecialPasses = passStudent.filter((pass) => pass.type === 'special');
  const FilteredPassByTime = SpecialPasses.sort((a, b) => new Date(b.requested_timestamp).getTime() - new Date(a.requested_timestamp).getTime());
  const NewPass = FilteredPassByTime[0];
  const [passRoute, setPassRoute] = useState<string>('');

  useEffect(() => {
    if (NewPass?.status === 'in_review' && NewPass?.type === 'special'|| NewPass?.status === 'active' && NewPass?.type === 'special'){
      setPassRoute(NewPass.id);
    }
    else if (NewPass?.status === 'admin_review' && NewPass?.type === 'special'|| NewPass?.status === 'superadmin_review' && NewPass?.type === 'special'){
      setPassRoute(NewPass.id);
    }
    else{
      setPassRoute('');
    }
  }, [NewPass]);

  return (
    <div className={cn('text-center')}>
        <Button onClick={() => navigate(`/pass/${passRoute}`)} className='w-full mb-4 bg-yellow font-bold font-ibm-plex-mono text-center'>
            VER PERMISO ESPECIAL
        </Button>
      {children}
    </div>
  );
};

export default PassButton;