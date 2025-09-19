import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
import { PostgrestError } from "@supabase/postgrest-js";

interface WeeklyWorship {
    id: string;
    start_date: string;
    end_date: string;
    hogar: string;
}

const useFetchLatestWeeklyWorship = () => {
        const today = new Date();
        const daysSinceMonday = (today.getDay() + 6) % 7 + 1;
        const lastMonday = new Date(today);
        lastMonday.setDate(today.getDate() - daysSinceMonday - 6);
        const lastSunday = new Date(lastMonday);
        lastSunday.setDate(lastMonday.getDate() + 6);
        return [lastMonday, lastSunday];
    }

 export default useFetchLatestWeeklyWorship;