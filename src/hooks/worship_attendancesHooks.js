import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
const convertToISO = (dateStr) => {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date: ${dateStr}`);
    }
    return date.toISOString();
};
export const useFilterWorshipAttendanceByStudentAndTimeInterval = (student, WeeklyWorship) => {
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    const [studentAttendance, setStudentAttendance] = useState(null);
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
                }
                else {
                    setStatus('success');
                    setStudentAttendance(data);
                }
            }
            catch (error) {
                console.error('Error: ', error);
                setError(error);
                setStatus('error');
            }
        };
        if (WeeklyWorship) {
            filterWorshipAttendanceByStudentAndTimeInterval();
        }
    }, [WeeklyWorship, student]);
    return { status, error, studentAttendance };
};
export const useFilterWorshipAttendanceByStudentRoomAndTimeInterval = (student, WeeklyWorship) => {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState(null);
    const [roomAttendance, setroomAttendance] = useState(null);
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
                }
                else {
                    setStatus('success');
                    setroomAttendance(data);
                }
            }
            catch (error) {
                console.error('Error: ', error);
                setError(error);
                setStatus('error');
            }
        };
        if (WeeklyWorship) {
            filterWorshipAttendanceByStudentAndTimeInterval();
        }
    }, [WeeklyWorship, student.room_id]);
    return { status, error, roomAttendance };
};
