import { useState, useEffect } from 'react';
import { useFilterWorshipAttendanceByStudentRoomAndTimeInterval } from './worship_attendancesHooks';
const useRoommatesAssistanceRate = (Student, weeklyWorship) => {
    const [roomPercentage, setRoomPercentage] = useState(0);
    const [roomAssistance, setRoomAssistance] = useState(0);
    const [roomTotal, setRoomTotal] = useState(0);
    const { roomAttendance } = useFilterWorshipAttendanceByStudentRoomAndTimeInterval(Student, weeklyWorship);
    useEffect(() => {
        if (roomAttendance) {
            roomAttendance?.map((attendance) => {
                if (attendance.attendance_status === 'on_time' || attendance.attendance_status === 'exempt') {
                    setRoomAssistance((prev) => prev + 1);
                }
                else if (attendance.attendance_status === 'late') {
                    setRoomAssistance((prev) => prev + 0.5);
                }
                setRoomTotal((prev) => prev + 1);
            });
            setRoomTotal(roomAttendance.length);
            setRoomPercentage(roomTotal > 0 ? (roomAssistance / roomTotal) * 100 : 0);
            setRoomPercentage((prev) => parseFloat(prev.toFixed(2)));
        }
    }, [roomAttendance]);
    return { roomPercentage, roomAssistance, roomTotal };
};
export default useRoommatesAssistanceRate;
