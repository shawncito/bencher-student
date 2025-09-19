import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
import { PostgrestError } from "@supabase/postgrest-js";

interface WorshipAttendance {
    id: string;
    student_id: string;
    worship_id: string;
    attendance_status : string;
    registered_at: string;
    exempt_reason: string;
}

interface  WeeklyWorship {
    id: string;
    start_date: string;
    end_date: string;
    hogar: string;
}

interface Student {
  id: string;
  uni_id: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  worship_trust_level: string;
  worship_trust_level_assign_by: string;
  birth_date: number;
  sex: string;
  room_id: string;
  is_active: boolean;
  is_exempt: boolean;
  can_request_pass: boolean;
  exempt_reason: string;
  qr_code: string;
  imagen: string;
}

const convertToISO = (dateStr: string): string => {
    const date = new Date(dateStr);
    
    if (isNaN(date.getTime())) {
      throw new Error(`Invalid date: ${dateStr}`);
    }
  
    return date.toISOString();
  };
  

  export const useFilterWorshipAttendanceByStudentAndTimeInterval = (
    student: Student,
    WeeklyWorship: WeeklyWorship | null
  ) => {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [error, setError] = useState<PostgrestError | null>(null);
    const [studentAttendance, setStudentAttendance] = useState<WorshipAttendance[] | null>(null);
  
    useEffect(() => {
      const filterWorshipAttendanceByStudentAndTimeInterval = async () => {
        if (!WeeklyWorship) {
          setError({ details: '', hint: '', code: '', message: 'Weekly worship data is not available' });
          setStatus('error');
          return;
        }
  
        setStatus('loading');
  
        const startDateISO = convertToISO(WeeklyWorship.start_date);
        const endDateISO = convertToISO(WeeklyWorship.end_date);
  
        try {
          console.log('aaa');
          const { data, error } = await supabase
            .from('worship_attendances')
            .select('*')
            .eq('student_id', student.id)
            .gte('registered_at', startDateISO)
            .lte('registered_at', endDateISO);
  
          if (error) {
            setError(error);
            setStatus('error');
          } else {
            setStatus('success');
            setStudentAttendance(data);
          }
        } catch (error) {
          console.error('Error: ', error);
          setError(error as PostgrestError);
          setStatus('error');
        }
      };
  
      if (WeeklyWorship) {
        filterWorshipAttendanceByStudentAndTimeInterval();
      }
    }, [WeeklyWorship, student]);
  
    return { status, error, studentAttendance };
  };

  export const useFilterWorshipAttendanceByStudentRoomAndTimeInterval = (
    student: Student,
    WeeklyWorship: WeeklyWorship

  ) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [error, setError] = useState<PostgrestError | null>(null);
    const [roomAttendance, setroomAttendance] = useState<WorshipAttendance[] | null>(null);
  
    useEffect(() => {
      const filterWorshipAttendanceByStudentAndTimeInterval = async () => {
        if (!WeeklyWorship) {
          setError({ details: '', hint: '', code: '', message: 'Weekly worship data is not available' });
          setStatus('error');
          return;
        }
  
        setStatus('loading');
  
        const startDateISO = convertToISO(WeeklyWorship.start_date);
        const endDateISO = convertToISO(WeeklyWorship.end_date);
  
        try {
          const { data, error } = await supabase
          .from('worship_attendances')
          .select('*, students!inner(room_id)')  
          .gte('registered_at', startDateISO) 
          .lte('registered_at', endDateISO)
          .eq('students.room_id', student.room_id); 
          if (error) {
            setError(error);
            setStatus('error');
          } else {
            setStatus('success');
            setroomAttendance(data);
          }
        } catch (error) {
          console.error('Error: ', error);
          setError(error as PostgrestError);
          setStatus('error');
        }
      };
  
      if (WeeklyWorship) {
        filterWorshipAttendanceByStudentAndTimeInterval();
      }
    }, [WeeklyWorship, student.room_id]);
  
    return { status, error, roomAttendance };
  };
