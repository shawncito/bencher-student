/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useContext } from 'react';
import { store } from '@/store';
import supabase from '@/supabase/client';
const convertToISO = (date) => new Date(date).toISOString();
export const useUser = (userId) => {
    const { dispatch } = useContext(store);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState(null);
    const [data, setData] = useState({
        student: null,
        passes: null,
        worshipAttendance: null,
        assistanceRate: { percentage: 0, total: 0, assistance: 0 }
    });
    useEffect(() => {
        const fetchData = async () => {
            if (!userId)
                return;
            setStatus('loading');
            setError(null);
            try {
                // Fetch student
                const { data: studentData, error: studentError } = await supabase
                    .from('students')
                    .select('*')
                    .eq('id', userId)
                    .single();
                if (studentError)
                    throw studentError;
                const today = new Date();
                const daysSinceMonday = (today.getDay() + 6) % 7 + 1;
                const lastMonday = new Date(today);
                lastMonday.setDate(today.getDate() - daysSinceMonday - 6);
                const lastSunday = new Date(lastMonday);
                lastSunday.setDate(lastMonday.getDate() + 6);
                // Fetch passes
                const { data: passesData, error: passesError } = await supabase
                    .from('passes')
                    .select('*')
                    .eq('student_id', userId);
                if (passesError)
                    throw passesError;
                // Fetch worship attendance
                const startDateISO = convertToISO(lastMonday.toDateString());
                const endDateISO = convertToISO(lastSunday.toDateString());
                const { data: attendanceData, error: attendanceError } = await supabase
                    .from('worship_attendances')
                    .select('*')
                    .eq('student_id', userId)
                    .gte('registered_at', startDateISO)
                    .lte('registered_at', endDateISO);
                if (attendanceError)
                    throw attendanceError;
                // Calculate assistance rate
                const total = attendanceData.length;
                const assistance = attendanceData.filter(a => a.attendance_status === 'on_time' || a.attendance_status === 'exempt').length
                    + 0.5 * attendanceData.filter(a => a.attendance_status === 'late').length;
                const percentage = total > 0 ? (assistance / total) * 100 : 0;
                // Update state and dispatch actions
                setData({
                    student: studentData,
                    passes: passesData,
                    worshipAttendance: attendanceData,
                    assistanceRate: { percentage, total, assistance }
                });
                dispatch({ type: 'SET_USER', payload: studentData });
                dispatch({ type: 'SET_ATTENDANCE_RATE', payload: { percentage, total, assistance } });
                dispatch({ type: 'SET_PASS_STUDENT', payload: passesData });
                // sets the current user pass
                dispatch({ type: 'SET_PASS', payload: passesData[passesData.length - 1] });
                setStatus('success');
            }
            catch (error) {
                console.error('Error fetching user data:', error);
                setError(error);
                setStatus('error');
            }
        };
        if (userId) {
            fetchData();
        }
        // Set up real-time subscription for passes
        const channel = supabase.channel('passes-changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'passes', filter: `student_id=eq.${userId}` }, (payload) => {
            console.log('Passes change received!', payload);
            fetchData();
        })
            .subscribe();
        return () => {
            supabase.removeChannel(channel);
        };
    }, [userId, dispatch]);
    return { ...data, status, error };
};
