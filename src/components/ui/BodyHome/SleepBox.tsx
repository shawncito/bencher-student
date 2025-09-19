import React from 'react';

interface SleepBoxProps {
  children?: React.ReactNode;
}

const SleepBox: React.FC<SleepBoxProps> = () => {

    return (
      <div className={'absolute bg-white p-2 rounded border border-black shadow-lg w-64 z-50'}>
        <div className={'mt-2 text-sm text-black'}>
          Es tarde, hemos deshabilitado los permisos por ahora.<br />
          Se habilitarán de nuevo mañana a las <strong className="font-bold">7:00 AM</strong>.
        </div>
      </div>
    );
  }
  
  export default SleepBox;
