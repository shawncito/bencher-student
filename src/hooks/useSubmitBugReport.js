import { useState } from 'react';
import supabase from '../supabase/client';
const useSubmitBugReport = () => {
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const submitBugReport = async (issueDescription) => {
        setIsLoading(true);
        setError(null);
        const guardData = localStorage.getItem('sb-xnpkzkrhotpcyaddxxoe-auth-token')
            ? JSON.parse(localStorage.getItem('sb-xnpkzkrhotpcyaddxxoe-auth-token')).user
            : null;
        const platform = 'bencher';
        try {
            const { error: insertError } = await supabase
                .from('bug_reports')
                .insert([
                {
                    user_metadata: guardData ? JSON.stringify(guardData) : null,
                    issue_description: issueDescription,
                    platform,
                },
            ]);
            if (insertError)
                throw insertError;
            return { success: true };
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
            setError(`Error submitting bug report: ${errorMessage}`);
            return { success: false, error: errorMessage };
        }
        finally {
            setIsLoading(false);
        }
    };
    return { submitBugReport, error, isLoading };
};
export default useSubmitBugReport;
