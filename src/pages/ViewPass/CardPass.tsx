import React, { useEffect, useContext } from 'react'; 
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardFooter, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useDeletePass } from '@/hooks/passHooks';
import extractPassInfo from '@/lib/extractPassInfo';
import { store } from '@/store'; // Import the store to access global state

interface CardPassProps {
  children?: React.ReactNode;
  pass?: any;
}

const CardPass = ({ pass, children }: CardPassProps) => {
  const { toast } = useToast();
  const passDates = extractPassInfo(pass);
  const navigate = useNavigate();
  const { deletePass } = useDeletePass();
  const [deleted, setDeleted] = React.useState(false);
  let status = '';
  // Access the global state
  const { state } = useContext(store);
  const { showSpecialOnly } = state.user;  // Access the new student state

  // Determine if today is the weekend
  


  const handleToast = () => {
    toast({
      title: "Permiso eliminado",
      description: "Procesando",
      variant: "warning",
    });
  };

  useEffect(() => {
    if (deleted) {
      navigate(`/`);
    }
  }, [deleted]);

  const bgColor = (() => {
    switch (pass.status) {
      case 'approved':
        status = 'APROBADO';
        return 'bg-whiteGreen';
      case 'in_review':
          status = 'EN REVISIÓN';
          return 'bg-yellow-300'; 
      case 'denied':
        status = 'DENEGADO';
        return 'bg-red-300'; 
      case 'exit_denied':
        status = 'DENEGADO EN SALIDA'; 
        return 'bg-red-300';
      case 'completed':
        status = 'COMPLETADO';
        return 'bg-cyan-300'; 
      case 'completed_late':
        status = 'COMPLETADO TARDE';
        return 'bg-orange-300'; 
      case 'withdrawn':
        status = 'RETIRADO';
        return 'bg-red-300'; 
      case 'active':
        status = 'ACTIVO';
        return 'bg-blue-300';
      case 'admin_review':
        status = 'EN REVISIÓN';
        return 'bg-teal-400';
      case 'superadmin_review':
        status = 'EN REVISIÓN';
        return 'bg-teal-400';
      default:
        return 'bg-defaultColor'; 
    }
  })();

  let resolved_by = '';
  switch (pass.resolved_by) {
    case 'automatic':
      resolved_by = 'Automático';
      break;
    case 'student':
      resolved_by = 'Estudiante';
      break;
    case 'admin':
      resolved_by = 'Preceptor';
      break;
  }

  return (
    <div className={cn('mr-8 ml-8')}>
      <Card className={cn('bg-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]', showSpecialOnly ? 'red-filter' : '')}>
        <CardHeader className='font-ibm-plex-mono'>
          <CardTitle className='flex justify-center mb-8'>{pass.type === 'special' ? "Permiso Especial" : "Permiso"}</CardTitle>
          <div className={`text-sm mb-8 mr-4 ml-4 flex flex-col items-center ${bgColor}`}>
            <CardTitle className='text-xl font-black'>
              {/* Check if it's weekend and display restriction message */}
              {showSpecialOnly ? '🚫 SE HAN DESHABILITADO LOS PERMISOS CON EXCEPCIÓN DE LOS ESPECIALES' : status}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className='flex flex-col items-center ml-4 mr-4 font-ibm-plex-mono'>
          <div className='flex flex-row justify-between w-full pb-2 mb-2 border-b-2 border-black'>
            <div>Creado en</div>
            <div className='flex flex-col items-end text-base font-bold'>
              <div>{passDates.date}</div>
              <div>{passDates.exitHour}</div>
            </div>
          </div>
          <div className='flex flex-row justify-between w-full pb-2 mb-2 border-b-2 border-black'>
            <div>Aprobado por</div>
            <div className='flex flex-row items-end font-bold'>
              <div>{resolved_by}</div>
            </div>
          </div>
          <div className='flex flex-row justify-between w-full pb-2 mb-2 border-b-2 border-black'>
            <div>Aprobado en</div>
            <div className='flex flex-col items-end font-bold'>
              <div>{passDates.date}</div>
              <div>{passDates.entryHour}</div>
            </div>
          </div>
          <div className='flex flex-col w-full pb-2 mb-2 border-b-2 border-black'>
            <div>Razón del permiso</div>
            <div className='font-bold break-words whitespace-pre-wrap'>
              <div>
                {pass.reason}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => {
              handleToast();
              deletePass(pass.id);
              setDeleted(true);
            }}
            className='bg-white w-full font-ibm-plex-mono font-bold shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'
          >
            Eliminar
          </Button>
        </CardFooter>
      </Card>
      {children}
    </div>
  );
};

export default CardPass;
