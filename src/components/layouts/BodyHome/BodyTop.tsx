import React, { useContext, useState, useEffect } from 'react';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import TopText from '@/components/ui/BodyHome/TopText';
import CardImage from '@/components/ui/BodyHome/CardImage';
import SleepBox from '@/components/ui/BodyHome/SleepBox';
import PassButton from '@/components/ui/BodyHome/PassButton';
import { format } from 'date-fns';

interface BodyTopProps {
  children?: React.ReactNode;
}

const BodyTop = ({ children }: BodyTopProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { state } = useContext(store);
  const { passStudent } = state.ui;
  const permit_states = state.ui.permit_states;
  const SpecialPasses = passStudent.filter((pass) => pass.type === 'special');
  const FilteredPassByTime = SpecialPasses.sort((a, b) => new Date(b.requested_timestamp).getTime() - new Date(a.requested_timestamp).getTime());
  const NewPass = FilteredPassByTime[0];
  // Validar si permit_states y created_at tienen valores válidos
  let hora_permit_states = '';
  let hora = 0;

  if (permit_states && permit_states.created_at) {
    try {
      hora_permit_states = format(new Date(permit_states.created_at), 'HH');
      hora = new Date().getHours() - parseInt(hora_permit_states);
    } catch (error) {
      console.error('Error formateando la fecha:', error);
    }
  }

  const Sleep = state.ui.showSleep;
  const card_images: string[] = [
    'images/main.png',
    'images/approvedPass.png',
    'images/nightRequest.png',
  ];

  const handleCloseSleepBox = () => {
    setIsOpen(!isOpen);
  }

  return (
    <div className={cn('mt-4 ml-8 mr-8 font-ibm-plex-mono')}>
      {NewPass?.status === 'in_review' && NewPass?.type === 'special'|| NewPass?.status === 'active' && NewPass?.type === 'special' || NewPass?.status === 'admin_review' && NewPass?.type === 'special'|| NewPass?.status === 'superadmin_review' && NewPass?.type === 'special' ? <PassButton /> : null}
      <div className='flex'>
        {permit_states?.state === 'blocked' ? (
          <div className="mb-2 flex flex-col items-center justify-center font-bold bg-gray-800 text-white p-4 rounded-md space-y-2">
            <div className="text-md">
              Hace {hora} horas
            </div>
            <div className="flex items-center space-x-2">
              <span>⚠️</span> 
              <span className="text-center">
                SOLO SE PUEDEN SOLICITAR PERMISOS ESPECIALES
              </span>
            </div>
          </div>
        ) : <TopText />}
        {Sleep && (
          <div
            onClick={handleCloseSleepBox}
            className={cn('ml-24 flex items-center font-bold text-black text-center')}
          >
            Zzz...
          </div>
        )}
        {isOpen && <SleepBox />}
      </div>
      <CardImage card_images={card_images} />
      {children}
    </div>
  );
};

export default BodyTop;
