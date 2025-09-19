import React, { useEffect, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useUpdateStudent } from '@/hooks/studentHooks';


interface TypescriptProps {
  children?: React.ReactNode;
  data:{percentage:number, total:number, assistance:number}
}

interface TypescriptPropsSmallButton {
  children?: React.ReactNode;
  data: {percentage:number, total:number, assistance:number}
  student: any
}

interface TypescriptPropsRoom {
  children?: React.ReactNode;
  student: any
}

interface TypescriptPropsSmallRoom {
  children?: React.ReactNode;
}

const getBackgroundColorClass = (percentage: number) => {
  if (percentage === 100) return 'bg-purple-500';
  if (percentage >= 90) return 'bg-blue-500'; 
  if (percentage >= 70) return 'bg-green-500'; 
  if (percentage < 70 && percentage >= 50) return 'bg-yellow-500'; 
  if (percentage < 50 && percentage > 0) return 'bg-red-500';
  if (percentage === 0) return 'bg-gray-500';
  return '';
};

const updateLocalStorageStatus = (worshipTrustLevel: string, localStatus: string | null) => {
  let newStatusValue = 0;
  const parsedLocalStatus = localStatus ? parseInt(localStatus) : 0;
  switch (worshipTrustLevel) {
    case 'spotless':
      newStatusValue = 4 - parsedLocalStatus;
      break;
    case 'consistent':
      newStatusValue = 3 - parsedLocalStatus;
      break;
    case 'average':
      newStatusValue = 2 - parsedLocalStatus;
      break;
    case 'inconsistent':
      newStatusValue = 1 - parsedLocalStatus;
      break;
    case 'negligent':
      newStatusValue = 0 - parsedLocalStatus;
      break;
    default:
      newStatusValue = parsedLocalStatus;
  }

  localStorage.setItem('status', newStatusValue.toString());
};

const PersonalButton = ({ children, data }: TypescriptProps) => {
  return (
    <Button
      variant="default"
      size="lg"
      className="font-ibm-plex-mono bg-[#FF80A4] text-black rounded-tl-lg w-36 h-28 flex flex-col items-center justify-center border-2 border-black shadow-[12px_10px_0px_0px_rgba(0,0,0,1)]"
      
    >
      <div className="text-lg font-bold">{data.assistance} de {data.total}</div>
      <div className="mt-2 text-base">Asistencias</div>
    </Button>
  );
  {children}
};

interface Status {
  state: string;
  status: string;
  position: number;
}

const RoomButton = ({ children, student }: TypescriptPropsRoom) => {
  const Day = new Date().getDay();
  const [status, setStatus] = useState<Status>({
    state: '',
    status: '',
    position: 0
  });
  const localStatus = localStorage.getItem('status');
  useEffect(() => {
    const calculateStatus = () => {
      let currentState = '';
      let currentPosition = 0;
      switch (student.worship_trust_level) {
        case 'spotless':
          currentState = 'Puntual';
          currentPosition = 4;
          break;
        case 'consistent':
          currentState = 'Consistente';
          currentPosition = 3;
          break;
        case 'average':
          currentState = 'Promedio';
          currentPosition = 2;
          break;
        case 'inconsistent':
          currentState = 'Inconsistente';
          currentPosition = 1;
          break;
        default:
          currentState = 'Puntual';
          currentPosition = 0;
      }

      setStatus({ state: currentState, status: student.worship_trust_level, position: currentPosition });
    };

    calculateStatus();
  }, [student.worship_trust_level]);

  useEffect(() => {
    if (localStatus && status.state != "" && Day === 0) {
      updateLocalStorageStatus(student.worship_trust_level, localStatus);
    } else {
      localStorage.setItem('status', status.position.toString());
    }
  }, [status.status]);

  return (
    <Button
      variant="default"
      size="lg"
      className="bg-[#B8FF9F] text-black rounded-tl-lg w-36 h-28 flex flex-col items-center justify-center border-2 border-black shadow-[12px_10px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="text-lg font-bold">{status.state}</div>
      {children}
    </Button>
  );
};

const SmallButton = ({ children, data, student }: TypescriptPropsSmallButton) => {
  const { fetchStudents} = useUpdateStudent();

  const worshipTrustLevel = useMemo(() => {
    if (data.percentage === 100) {
      return 'spotless';
    } else if (data.percentage >= 90) {
      return 'consistent';
    } else if (data.percentage >= 70) {
      return 'average';
    } else if (data.percentage >= 50) {
      return 'inconsistent';
    } else if (data.percentage > 0) {
      return 'negligent';
    } else {
      return 'spotless'; 
    }
  }, [data.percentage]);

  useEffect(() => {
    fetchStudents(student, worshipTrustLevel);
  }, [worshipTrustLevel]);
  const bgColorClass = getBackgroundColorClass(data.percentage);

  return (
    <Button
      variant="default"
      size="icon"
      className={`text-black rounded-tl-lg w-20 h-20 flex items-center justify-center border-2 border-black shadow-[12px_10px_0px_0px_rgba(0,0,0,1)] ${bgColorClass}`}
    >
      <div className={`text-lg border-black font-bold`}>+{data.percentage}%</div>
    </Button>
  );
  {children}
};


const SmallButtonRoom = ({ children }: TypescriptPropsSmallRoom) => {
  const localStatus = localStorage.getItem('status') || '0'; // Default to '0' if null
  const [streakLevel, setStreakLevel] = useState('');

  useEffect(() => {
  if (parseInt(localStatus) > 0){
    setStreakLevel(`😱 +${localStatus}`);
  }
  else if (parseInt(localStatus) === 0){
    setStreakLevel(`😗 ${localStatus}`);
  }
  else if (parseInt(localStatus) < 0){
    setStreakLevel(`😭 ${localStatus}`)
    }
  }
  , [localStatus]);
  return (
    <Button
      variant="default"
      size="icon"
      className="text-black rounded-tl-lg w-20 h-20 flex items-center justify-center border-2 border-black shadow-[12px_10px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="text-lg border-black font-bold">{streakLevel}</div>
      {children}
    </Button>
  );
};

export { PersonalButton, RoomButton, SmallButton, SmallButtonRoom };
