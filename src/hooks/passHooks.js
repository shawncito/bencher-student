import { useState, useEffect, useContext } from "react";
import { store } from "@/store";
import supabase from "@/supabase/client";
export const useFetchPass = () => {
    const { dispatch } = useContext(store);
    const [status, setStatus] = useState("idle");
    const [pass, setPass] = useState(null);
    const [error, setError] = useState(null);
    const SET_PASS = (data) => {
        dispatch({ type: 'SET_PASS', payload: data });
    };
    useEffect(() => {
        const fetchRooms = async () => {
            setStatus('loading');
            try {
                const { data, error } = await supabase
                    .from('passes')
                    .select('*');
                if (error) {
                    setError(error);
                }
                else {
                    setPass(data);
                    SET_PASS(data);
                    setStatus('success');
                }
                setStatus('success');
            }
            catch (error) {
                console.error('error: ', error);
                setStatus('error');
            }
        };
        fetchRooms();
    }, []);
    console.log('pass: ', pass);
    return { status, pass, error };
};
export const useFetchPassByStudentId = (studentId) => {
    const { dispatch } = useContext(store);
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    const [passes, setPasses] = useState(null);
    useEffect(() => {
        const fetchPassesByStudentId = async () => {
            setStatus("loading");
            try {
                const { data, error } = await supabase
                    .from('passes')
                    .select('*')
                    .eq('student_id', studentId);
                if (error) {
                    setError(error);
                    setStatus("error");
                }
                else {
                    setPasses(data);
                    dispatch({ type: 'SET_PASS_STUDENT', payload: data });
                    setStatus("success");
                }
            }
            catch (error) {
                console.error('error: ', error);
                setStatus("error");
            }
        };
        if (studentId) {
            fetchPassesByStudentId();
            const channel = supabase.channel('passes-channel')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'passes', filter: `student_id=eq.${studentId}` }, (payload) => {
                console.log('Change received!', payload);
                fetchPassesByStudentId();
            })
                .subscribe();
            return () => {
                supabase.removeChannel(channel); // Limpieza del canal
            };
        }
    }, [studentId, dispatch]); // Agrega studentId y dispatch como dependencias
    return { passes, status, error };
};
export const useInsertPass = () => {
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    const insertPass = async (data) => {
        setStatus('loading');
        try {
            const { error } = await supabase
                .from('passes')
                .insert([{ id: data.id,
                    student_id: data.student_id,
                    requested_timestamp: data.requested_timestamp,
                    status: data.status,
                    resolved_by: data.resolved_by,
                    resolved_reason: data.resolved_reason,
                    resolved_timestamp: data.resolved_timestamp,
                    overridden: data.overridden,
                    overridden_by: data.overridden_by,
                    overridden_timestamp: data.overridden_timestamp,
                    overridden_reason: data.overridden_reason,
                    exit_timestamp: data.exit_timestamp,
                    exit_stamped_by: data.exit_stamped_by,
                    entry_timestamp: data.entry_timestamp,
                    entry_stamped_by: data.entry_stamped_by,
                    entry_observation: data.entry_observation,
                    reason: data.reason,
                    exit_denied_timestamp: data.exit_denied_timestamp,
                    exit_denied_by: data.exit_denied_by,
                    exit_denied_reason: data.exit_denied_reason,
                    type: data.type,
                    special_pass_end_date: data.special_pass_end_date,
                    special_pass_type: data.special_pass_type,
                    residence: data.residence
                }]);
            if (error) {
                setError(error);
                setStatus('error');
            }
            else {
                setStatus('success');
            }
        }
        catch (error) {
            console.error('error: ', error);
            setStatus('error');
        }
    };
    return { insertPass, status, error };
};
export const useDeletePass = () => {
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    const deletePass = async (id) => {
        setStatus('loading');
        try {
            const { error } = await supabase
                .from('passes')
                .delete()
                .eq('id', id);
            if (error) {
                setError(error);
                setStatus('error');
            }
            else {
                setStatus('success');
            }
        }
        catch (error) {
            console.error('error: ', error);
            setStatus('error');
        }
    };
    return { deletePass, status, error };
};
export const useFetchNewPassByStudentId = (studentId) => {
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    const [NewPass, setNewPass] = useState(null);
    const fetchNewPassByStudentId = async () => {
        setStatus("loading");
        try {
            const { data, error } = await supabase
                .from('passes')
                .select('*')
                .eq('student_id', studentId)
                .order('requested_timestamp', { ascending: false })
                .limit(1);
            if (error) {
                setError(error);
                setStatus("error");
            }
            else {
                setNewPass(data[0]);
                setStatus("success");
            }
        }
        catch (error) {
            console.error('error: ', error);
            setStatus("error");
        }
    };
    useEffect(() => {
        if (studentId) {
            fetchNewPassByStudentId();
        }
    }, [studentId]);
    return { NewPass, status, error };
};
