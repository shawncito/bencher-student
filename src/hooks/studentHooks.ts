import { useState, useEffect, useContext, useCallback } from "react";
import { store } from "@/store";
import supabase from "@/supabase/client";
import { PostgrestError } from "@supabase/postgrest-js";
import { StudentType } from "@/lib/types";

export const useFetchStudents = () => {
  const { dispatch } = useContext(store);
  const [status, setStatus] = useState<string>("idle");
  const [students, setStudents] = useState<StudentType[] | null>(null);
  const [error, setError] = useState<PostgrestError | null>(null);

  const setUserData = useCallback((data: StudentType[]) => {
    dispatch({ type: 'SET_USER_DATA', payload: data });
  }, [dispatch]);

  useEffect(() => {
    const fetchStudents = async () => {
      setStatus('loading');

      try {
        const { data, error } = await supabase
          .from('students')
          .select('*');
          
        if (error) {
          setError(error);
        } else {
          setStudents(data);
          setUserData(data);
          setStatus('success');
        }
      } catch(error) {
        console.error('error: ', error);
        setStatus('error');
      }
    };

    fetchStudents();
  }, [setUserData]);

  return { status, students, error };
};

export const useUpdateStudent = () => {
  const { dispatch } = useContext(store);
  const [status, setStatus] = useState<string>("idle");
  const [students, setStudents] = useState<StudentType | null>(null);
  const [error, setError] = useState<PostgrestError | null>(null);

  const setUserData = useCallback((data: StudentType[]) => {
    dispatch({ type: 'SET_USER_DATA', payload: data });
  }, [dispatch]);

  const fetchStudents = async (student: StudentType, worship_trust_level: string) => {
      setStatus('loading');

      try {
        const { data, error } = await supabase
          .from('students')
          .update({ worship_trust_level: worship_trust_level })
          .eq('id', student.id) 
          .select(); 
          
        if (error) {
          setError(error);
        } else {
          setStudents(data[0]);
          setUserData(data[0]);
          setStatus('success');
        }
      } catch(error) {
        console.error('error: ', error);
        setStatus('error');
      }
    };


  return { status, students, error, fetchStudents };
};

export const useFetchStudentByStudentId = (studentId: string) => {
  const { dispatch } = useContext(store);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<PostgrestError | null>(null);
  const [student, setStudent] = useState<StudentType | null>(null);

  useEffect(() => {
    const fetchStudentByStudentId = async () => {
      setStatus('loading');
      setError(null);
      try {
        const { data, error } = await supabase
          .from('students')
          .select('*')
          .eq('id', studentId)
          .single();

        if (error) {
          setError(error);
          setStatus('error');
        } else {
          setStudent(data);
          dispatch({ type: 'SET_USER', payload: data });
          setStatus('success');
        }
      } catch (error) {
        console.error('Error fetching student:', error);
        setError(error as PostgrestError);
        setStatus('error');
      }
    };

    if (studentId) {
      fetchStudentByStudentId();
    }
  }, [studentId, dispatch]); // Agrega studentId como dependencia

  return { status, error, student };
};

export const useFilterStudentsByRoomId = (studentRoomId: string) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<PostgrestError | null>(null);
  const [studentsPerRoom, setStudentsPerRoom] = useState<StudentType[] | null>(null);

  useEffect(() => {
    const fetchStudentsByRoomId = async () => {
      setStatus('loading');
      setError(null); 

      try {
        const { data, error } = await supabase
          .from('students')
          .select('*')
          .eq('room_id', studentRoomId);

        if (error) {
          setError(error);
          setStatus('error');
        } else {
          setStudentsPerRoom(data);
          setStatus('success');
        }
      } catch (error) {
        console.error('Error fetching students:', error);
        setError(error as PostgrestError);
        setStatus('error');
      }
    };

    if (studentRoomId) {
      fetchStudentsByRoomId();
    }
  }, [studentRoomId]);

  return { status, error, studentsPerRoom };
};
