import React, { useContext } from 'react';
import { store } from '@/store';
import BodyTop from './BodyTop';
import { PersonalButton, RoomButton, SmallButton, SmallButtonRoom } from '@/components/ui/CustomButtons';
import CompletedPassesTable from '@/components/ui/CompletedPassesTable';

interface TypescriptProps {
  children?: React.ReactNode;
}

const BodyHome = ({ children }: TypescriptProps) => {
  const { state } = useContext(store);
  const { student } = state.user;
  const { attendanceRate } = state.worship;
  return (
    <div className='pb-20 font-ibm-plex-mono'>
      <BodyTop />
      {children}
      <div className='mt-12 mb-12 bg-dot-pattern bg-[length:50px_50px] pt-4 pb-4'>
        <div className="ml-8 mr-8 text-black bg-white-900">
          <h2 className="mb-4 text-2xl font-bold">Esta semana</h2>
          <div className="mb-8">
            <h3 className="mb-2 text-lg font-semibold">Personal</h3>
            <div className="flex gap-16">
              <PersonalButton data={attendanceRate} />
              <SmallButton data={attendanceRate} student={student}/>
            </div>
          </div>
          <div className="mb-8">
            <h3 className="mb-2 text-lg font-semibold">Nivel de Confianza</h3>
            <div className="flex gap-16">
              <RoomButton student={student} />
              <SmallButtonRoom/>
            </div>
          </div>
        </div>
      </div>
      <div className="ml-8 mr-8">
        <h3 className="mb-2 text-lg font-semibold">Permisos Anteriores</h3>
        <CompletedPassesTable />
      </div>
    </div>
  );
};

export default BodyHome;
