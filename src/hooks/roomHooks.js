import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
export const useFetchRooms = () => {
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchRooms = async () => {
            setStatus('loading');
            try {
                const { data, error } = await supabase
                    .from('rooms')
                    .select('*');
                if (error) {
                    setError(error);
                }
                console.log({ data });
                setStatus('success');
            }
            catch (error) {
                console.error('error: ', error);
                setStatus('error');
            }
        };
        fetchRooms();
    }, []);
    return { status, error };
};
export const useGetRoomByStudentId = (roomId) => {
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);
    const [room, setRoom] = useState(null);
    useEffect(() => {
        const filterRoomByStudentRoomId = async () => {
            setStatus('loading');
            try {
                const { data, error } = await supabase
                    .from('rooms')
                    .select('*')
                    .eq('id', roomId);
                if (error) {
                    setError(error);
                    setStatus('error');
                    return null;
                }
                setStatus('success');
                setRoom(data ? data[0] : null);
                return data ? data[0] : null;
            }
            catch (error) {
                console.error('error: ', error);
                setStatus('error');
                setError(error);
                return null;
            }
        };
        filterRoomByStudentRoomId();
    }, [roomId]);
    return { status, error, room };
};
