import React, { useState, useEffect, useContext } from 'react';
import { cn } from '@/lib/utils';
import { v4 as uuidv4 } from 'uuid';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '../use-toast';
import { store } from '@/store';
import { useInsertPass } from '@/hooks/passHooks';
import { Select, SelectTrigger, SelectItem, SelectContent, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Calendar } from '@/components/ui/calendar';
import { format, addDays, setHours, setMinutes, setSeconds, isWithinInterval, isToday, isAfter } from 'date-fns';

const getNextWeekend = () => {
  const today = new Date();
  const currentDay = today.getDay();

  let nextFriday, nextSunday;

  if (currentDay <= 4) {
    nextFriday = setHours(setMinutes(setSeconds(addDays(today, 5 - currentDay), 0), 0), 0);
    nextSunday = setHours(setMinutes(setSeconds(addDays(today, 7 - currentDay), 59), 59), 23);
  } else {
    nextFriday = setHours(setMinutes(setSeconds(addDays(today, 12 - currentDay), 0), 0), 0);
    nextSunday = setHours(setMinutes(setSeconds(addDays(today, 14 - currentDay), 59), 59), 23);
  }

  return { nextFriday, nextSunday };
};

const isDateWithinNextWeekend = (date: Date, returnTime: string) => {
  const { nextFriday, nextSunday } = getNextWeekend();
  const today = new Date();
  
  // Si es el mismo día (sábado o domingo), validar que la hora de regreso sea futura
  if (isToday(date) && (today.getDay() === 6 || today.getDay() === 0)) {
    const now = new Date();
    const [hours, minutes] = returnTime.split(':').map(Number);
    const returnDateTime = setHours(setMinutes(now, minutes), hours);
    return isAfter(returnDateTime, now);
  }

  // Validación para fines de semana próximos
  return isWithinInterval(date, { start: nextFriday, end: nextSunday });
};

const CreatePassModal = ({ children, show, onClose }) => {
  const { state, dispatch } = useContext(store);
  const student = state.user.student;
  const student_id = student.id;
  const [razon, setRazon] = useState<string>(''); 
  const [motivo, setMotivo] = useState<string>(''); 
  const [date, setDate] = useState<Date | undefined>(new Date()); 
  const [horaRegreso, setHoraRegreso] = useState<string>(''); 
  const { toast } = useToast();
  const { insertPass } = useInsertPass();
  const [trustLevel, setTrustLevel] = useState<string>('');
  const [expanded, setExpanded] = useState(false); // Handle expanded form
  const [isSpecial, setIsSpecial] = useState(false); // Switch state
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({
    razon: false,
    motivo: false,
    date: false,
    horaRegreso: false,
  });

  useEffect(() => {
    if (student.worship_trust_level === 'negligent' || student.worship_trust_level === 'inconsistent') {
      setTrustLevel('manual');
    } else {
      setTrustLevel('automatic');
    }
  }, [student.worship_trust_level]);

  const validateForm = () => {
    let newErrors = {
      razon: !razon,
      motivo: isSpecial && !motivo,
      date: !date,
      horaRegreso: isSpecial && !horaRegreso,
    };

    // Validación extra para la fecha y hora de hoy
    if (date && isToday(date)) {
      if (!horaRegreso || !isDateWithinNextWeekend(date, horaRegreso)) {
        newErrors.horaRegreso = true;
      }
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleSolicitarClick = async () => {
    const currentDateISO = new Date().toISOString();

    if (isSpecial && date && !isDateWithinNextWeekend(date, horaRegreso)) {
      toast({
        title: 'Fecha Invalida',
        description: "Permiso especial solo puede ser durante fin de semana inmediato o en horas futuras de hoy.",
        variant: 'destructive',
      });
      return;
    }

    if (!validateForm()) {
      toast({
        title: 'Campos incompletos',
        description: 'Se deben llenar todos los espacios correctamente',
        variant: 'destructive',
      });
      return;
    }

    const formattedDate = isSpecial && date ? format(date, 'yyyy-MM-dd') : null;

    const default_Pass = {
      id: uuidv4(),
      student_id: student_id,
      reason: razon,
      requested_timestamp: currentDateISO,
      status: trustLevel === 'manual' || isSpecial ? 'in_review' : 'approved',
      resolved_by: trustLevel === 'manual' ? 'admin' : 'automatic',
      resolved_reason: null,
      resolved_timestamp: trustLevel === 'manual' ? null : currentDateISO,
      overridden: false,
      overridden_by: null,
      overridden_timestamp: null,
      overridden_reason: null,
      exit_timestamp: trustLevel === 'manual' ? null : currentDateISO,
      exit_stamped_by: trustLevel === 'manual' ? null : null,
      entry_timestamp: trustLevel === 'manual' ? null : currentDateISO,
      entry_stamped_by: trustLevel === 'manual' ? null : null,
      entry_observation: null,
      exit_denied_timestamp: null,
      exit_denied_by: null,
      exit_denied_reason: null,
      type: isSpecial ? 'special' : 'daily',
      special_pass_end_date: isSpecial ? (date ? date.toISOString() : null) : null,
      special_pass_type: isSpecial ? motivo : null,
      residence: student.sex === 'male' ? "hogar_de_varones" : "hogar_de_señoritas",
      return_time: isSpecial ? horaRegreso : null,
    };
    
    await insertPass(default_Pass);

    toast({
      title: 'Nuevo Permiso',
      description: 'Procesando',
      variant: 'default',
    });
    dispatch({ type: 'SET_RELOAD', payload: true });
    onClose();
  };

  const handleSetRazon = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setRazon(e.target.value);
  };

  const handleExpandToggle = () => {
    setIsSpecial(!isSpecial);
    setExpanded(!expanded);
  };

  const formattedDate = date ? format(date, 'MMMM d, yyyy') : 'Selecciona una fecha';

  return (
    <div className={cn('')}>
      <Dialog open={show} onOpenChange={onClose}>
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 bg-black opacity-50" />
          <DialogContent className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-md shadow-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-bold font-ibm-plex-mono text-xl">Nuevo Permiso</DialogTitle>
            </DialogHeader>
            {trustLevel === 'manual' && (
            <div className="">
              <div className="flex items-center">
                <span className="font-bold text-lg mr-2">⚠ Atención</span>
              </div>
              <div className="mt-2">
                Debido a la cantidad de asistencias registradas, el permiso tendrá que ser manualmente aprobado por un Monitor o Administrador.
              </div>
            </div>
          )}
            <DialogDescription className="flex flex-col gap-2">
              Razón <span className="text-red-500">{errors.razon && '*'}</span>
              <Textarea value={razon} onChange={handleSetRazon} placeholder="Ej: Necesito comprar lápices" className={`w-full h-20 ${errors.razon ? 'border-red-500' : ''}`} />
            </DialogDescription>

            {/* Switch para Especial */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <Switch checked={isSpecial} onCheckedChange={handleExpandToggle} />
              <span className="font-bold font-['IBM_Plex_Mono']">Especial</span>
            </div>

            {expanded && (
              <div className="mt-4">
                {/* Motivo Dropdown */}
                <Select value={motivo} onValueChange={(value: string) => setMotivo(value)}>
                  <SelectTrigger className={`w-full px-2 py-1 text-left text-black bg-white border-2 rounded-lg ${errors.motivo ? 'border-red-500' : ''}`}>
                    <SelectValue placeholder='Motivo' />
                  </SelectTrigger>
                  <SelectContent className="w-full text-left bg-white border-2 rounded-lg">
                    <SelectItem value="practice">Practica</SelectItem>
                    <SelectItem value="weekend">Fin de Semana</SelectItem>
                    <SelectItem value="vacation">Vacaciones</SelectItem>
                  </SelectContent>
                </Select>

                {/* Fecha de Regreso Calendar */}
                <div className="mt-4">
                  <label htmlFor="fecha-regreso" className="block font-semibold">Fecha de Regreso <span className="text-red-500">{errors.date && '*'}</span></label>
                  <div className={`flex items-center px-2 py-2 mx-auto bg-blue-200 border-2 rounded-lg w-72 ${errors.date ? 'border-red-500' : ''}`}>
                    <span className="font-semibold">{formattedDate}</span>
                  </div>
                  <Calendar 
                    mode="single" 
                    selected={date || undefined} 
                    onSelect={(selectedDate) => setDate(selectedDate as Date)}  
                    className="mx-auto mt-2"
                  />
                </div>

                {/* Hora de Regreso Time Input */}
                <div className="mt-4">
                  <label htmlFor="hora-regreso" className="block font-semibold">Hora de Regreso <span className="text-red-500">{errors.horaRegreso && '*'}</span></label>
                  <input
                    type="time"
                    id="hora-regreso"
                    value={horaRegreso}
                    onChange={(e) => setHoraRegreso(e.target.value)}
                    className={`w-full px-2 py-1 text-center border-2 rounded-lg ${errors.horaRegreso ? 'border-red-500' : ''}`}
                  />
                </div>
              </div>
            )}

            <Button onClick={handleSolicitarClick} className="w-full py-2 mt-4 font-bold text-white bg-primary font-ibm-plex-mono">
              Solicitar
            </Button>
            <DialogFooter className="flex flex-row justify-center items-center gap-8 mt-4">
              <DialogClose asChild>
                <Button className="font-ibm-plex-mono font-bold">
                  Cerrar
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </DialogPortal>
      </Dialog>
      {children}
    </div>
  );
};

export default CreatePassModal;
