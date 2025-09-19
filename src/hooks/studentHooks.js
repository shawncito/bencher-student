import { useState, useEffect, useContext, useCallback } from "react";
import { store } from "@/store";
import supabase from "@/supabase/client";
export const useFetchStudents = () => {
    const { dispatch } = useContext(store);
    const [status, setStatus] = useState("idle");
    const [students, setStudents] = useState(null);
    const [error, setError] = useState(null);
    const setUserData = useCallback((data) => {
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
                }
                else {
                    setStudents(data);
                    setUserData(data);
                    setStatus('success');
                }
            }
            catch (error) {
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
    const [status, setStatus] = useState("idle");
    const [students, setStudents] = useState(null);
    const [error, setError] = useState(null);
    const setUserData = useCallback((data) => {
        dispatch({ type: 'SET_USER_DATA', payload: data });
    }, [dispatch]);
    const fetchStudents = async (student, worship_trust_level) => {
        setStatus('loading');
        try {
            const { data, error } = await supabase
                .from('students')
                .update({ worship_trust_level: worship_trust_level })
                .eq('id', student.id)
                .select();
            if (error) {
                setError(error);
            }
            else {
                setStudents(data[0]);
                setUserData(data[0]);
                setStatus('success');
            }
        }
        catch (error) {
            console.error('error: ', error);
            setStatus('error');
        }
    };
    return { status, students, error, fetchStudents };
};
export const useFetchStudentByStudentId = (studentId) => {
    const { dispatch } = useContext(store);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState(null);
    const [student, setStudent] = useState(null);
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
                }
                else {
                    setStudent(data);
                    dispatch({ type: 'SET_USER', payload: data });
                    setStatus('success');
                }
            }
            catch (error) {
                console.error('Error fetching student:', error);
                setError(error);
                setStatus('error');
            }
        };
        if (studentId) {
            fetchStudentByStudentId();
        }
    }, [studentId, dispatch]); // Agrega studentId como dependencia
    return { status, error, student };
};
export const useFilterStudentsByRoomId = (studentRoomId) => {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState(null);
    const [studentsPerRoom, setStudentsPerRoom] = useState(null);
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
                }
                else {
                    setStudentsPerRoom(data);
                    setStatus('success');
                }
            }
            catch (error) {
                console.error('Error fetching students:', error);
                setError(error);
                setStatus('error');
            }
        };
        if (studentRoomId) {
            fetchStudentsByRoomId();
        }
    }, [studentRoomId]);
    return { status, error, studentsPerRoom };
};
