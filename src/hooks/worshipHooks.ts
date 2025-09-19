import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
import { PostgrestError } from "@supabase/postgrest-js";

interface WeeklyWorship {
    id: string;
    start_date: string;
    end_date: string;
    hogar: string;
}

interface Worships{
    id: string
    date: string
    registrant: string
    registered_type: string
    time_of_day: string
    notes: string
    title: string
    full_attendance_rooms: string
    status: string
    hogar_tipo: string
}

const convertToISO = (dateStr: string): string => {
    const date = new Date(dateStr);
    
    if (isNaN(date.getTime())) {
      throw new Error(`Invalid date: ${dateStr}`);
    }
  
    return date.toISOString();
  };

  const useFetchWeeklyWorships = (room: string | null, WeeklyWorship: WeeklyWorship | null) => {
    console.log(WeeklyWorship);
    console.log(room);

    if (room === 'hogar_de_varones'){
      room = 'varones';
    }
    if (room === 'hogar_de_mujeres'){
      room = 'señoritas';
    }
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [error, setError] = useState<PostgrestError | null>(null);
    const [WorshipsWeek, setWorshipsWeek] = useState<Worships[]>([]); 
    
    const startDateISO = WeeklyWorship ? convertToISO(WeeklyWorship.start_date) : null;
    const endDateISO = WeeklyWorship ? convertToISO(WeeklyWorship.end_date) : null;
  
    useEffect(() => {
      const fetchWeeklyWorship = async () => {
        if (!WeeklyWorship || !room) {
          setError({
            details: '',
            hint: '',
            code: '',
            message: 'Weekly worship data is not available',
          });
          setStatus('error');
          return;
        }
  
        setStatus('loading');
  
        try {
          const { data, error } = await supabase
            .from('worships')
            .select('*')
            .eq('hogar_tipo', room || '') 
            .order('date', { ascending: true })
            .gte('date', startDateISO)
            .lte('date', endDateISO);
  
          if (error) {
            setError(error);
            setStatus('error');
          } else {
            setWorshipsWeek((data as Worships[]) || []); 
            setStatus('success');
          }
        } catch (error) {
          console.error('Error fetching latest weekly worship:', error);
          setStatus('error');
        }
      };
  
      if (WeeklyWorship && room) {
        fetchWeeklyWorship();
      }
    }, [WeeklyWorship, room]);
  
    return { status, error, WorshipsWeek };
  };

  export default useFetchWeeklyWorships;