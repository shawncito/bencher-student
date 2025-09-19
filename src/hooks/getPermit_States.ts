import { useState, useEffect, useContext } from "react";
import { store } from "@/store";
import supabase from "@/supabase/client";
import { PostgrestError } from "@supabase/postgrest-js";

interface PermitState {
    id: string;
    created_at: string;
    state: string;
    hogar: string;
}

const useFetchPermitStates = (hogar: string) => {
    const { dispatch } = useContext(store);
    const [status, setStatus] = useState("idle");
    const [permitStates, setPermitStates] = useState<PermitState[] | null>(null);
    const [error, setError] = useState<PostgrestError | null>(null);
    

    const SET_PERMIT_STATES = (data: PermitState | null) => {
        if (data) {
            dispatch({ type: 'SET_PERMIT_STATES', payload: data });
        }
    };

    useEffect(() => {
        const fetchPermitStates = async () => {
            setStatus('loading');
            setError(null); // Clear previous errors

            try {
                const { data, error } = await supabase
                .from('permit_states')
                .select('*')
                .order('created_at', { ascending: false }) // Log data after fetching
                .eq('hogar', hogar) // Ensure the hogar filter is applied

                if (error) {
                    console.error('Supabase error:', error);
                    setError(error);
                    setStatus('error');
                } else if (data && data.length > 0) {
                    setPermitStates(data);
                    SET_PERMIT_STATES(data[0]);
                    setStatus('success');
                } else {
                    // Handle empty result
                    console.warn('No permit states found');
                    setPermitStates(null);
                    setStatus('no-data'); // Define a new status for clarity
                }
            } catch (error) {
                console.error('Fetch error:', error);
                setError(error as PostgrestError);
                setStatus('error');
            }
        };

        if (hogar) {
            fetchPermitStates();
        } else {
            console.warn('Hogar is undefined or empty');
        }
    }, [hogar]);

    return { status, permitStates, error };
};

export default useFetchPermitStates;
