import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
const convertToISO = (dateStr) => {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date: ${dateStr}`);
    }
    return date.toISOString();
};
const useFetchWeeklyWorships = (room, WeeklyWorship) => {
    console.log(WeeklyWorship);
    console.log(room);
    if (room === 'hogar_de_varones') {
        room = 'varones';
    }
    if (room === 'hogar_de_mujeres') {
        room = 'señoritas';
    }
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState(null);
    const [WorshipsWeek, setWorshipsWeek] = useState([]);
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
                }
                else {
                    setWorshipsWeek(data || []);
                    setStatus('success');
                }
            }
            catch (error) {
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
