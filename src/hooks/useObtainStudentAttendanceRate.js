import { useEffect, useState } from "react";
import { useFilterWorshipAttendanceByStudentAndTimeInterval } from "./worship_attendancesHooks";
const useObtainStudentAssistanceRate = (student, WeeklyWorship) => {
    const { studentAttendance } = useFilterWorshipAttendanceByStudentAndTimeInterval(student, WeeklyWorship);
    const [data, setData] = useState({ percentage: 0, total: 0, assistance: 0 });
    useEffect(() => {
        if (studentAttendance && WeeklyWorship) {
            const total = studentAttendance.length;
            const studentAssistances = studentAttendance.filter((attendance) => attendance.attendance_status === "on_time" || attendance.attendance_status === "exempt");
            const lateAssistances = studentAttendance.filter((attendance) => attendance.attendance_status === "late");
            const assistance = studentAssistances.length + lateAssistances.length * 0.5;
            const percentage = total > 0 ? (assistance / total) * 100 : 0;
            percentage.toFixed(2);
            setData({ percentage, total, assistance });
        }
    }, [studentAttendance, WeeklyWorship]);
    return { data };
};
export default useObtainStudentAssistanceRate;
