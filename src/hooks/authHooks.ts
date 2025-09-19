import { useState, useEffect } from 'react';
import supabase from '@/supabase/client';
export const useGetUserSession = (session) => {
    const [userToken, setUserToken] = useState(null);
    const [getUserError, setGetUserError] = useState(null);
    const [getUserStatus, setGetUserStatus] = useState('idle');
    useEffect(() => {
        if (!session)
            return;
        const fetchUser = async () => {
            setGetUserStatus('loading');
            const { data, error } = await supabase.auth.refreshSession({ refresh_token: session.refresh_token });
            if (error) {
                setGetUserError(error.message);
                setGetUserStatus('error');
            }
            else {
                localStorage.setItem('sb-xnpkzkrhotpcyaddxxoe-auth-token', JSON.stringify(data.session));
                setUserToken(data.session);
                setGetUserStatus('success');
            }
        };
        fetchUser();
    }, [session]);
    return { userToken, getUserError, getUserStatus };
};
export const useSignOut = () => {
    const [signOutStatus, setSignOutStatus] = useState('idle'); // 'idle', 'sending', 'success', 'error'
    const [signOutError, setSignOutError] = useState('');
    const signOut = async () => {
        setSignOutStatus('sending');
        setSignOutError('');
        const { error } = await supabase.auth.signOut();
        if (error) {
            setSignOutStatus('error');
            setSignOutError(error.message);
        }
        else {
            setSignOutStatus('success');
        }
    };
    return {
        signOut,
        signOutStatus,
        signOutError,
    };
};
