import { useState, useEffect } from 'react';
import { useFilterWorshipAttendanceByStudentRoomAndTimeInterval } from './worship_attendancesHooks';

interface Student {
  id: string;
  uni_id: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  worship_trust_level: string;
  worship_trust_level_assign_by: string;
  birth_date: number;
  sex: string;
  room_id: string;
  is_active: boolean;
  is_exempt: boolean;
  can_request_pass: boolean;
  exempt_reason: string;
  qr_code: string;
  imagen: string;
}

interface WeeklyWorship {
  id: string;
  start_date: string;
  end_date: string;
  hogar: string;
}

const useRoommatesAssistanceRate = (Student: Student, weeklyWorship: WeeklyWorship) => {
  const [roomPercentage, setRoomPercentage] = useState(0);
  const [roomAssistance, setRoomAssistance] = useState(0);
  const [roomTotal, setRoomTotal] = useState(0);

  const { roomAttendance } = useFilterWorshipAttendanceByStudentRoomAndTimeInterval(Student, weeklyWorship);
  useEffect(() => {
    if (roomAttendance) {
      roomAttendance?.map((attendance) => {
        if (attendance.attendance_status === 'on_time' || attendance.attendance_status === 'exempt') {
          setRoomAssistance((prev) => prev + 1);
        } else if (attendance.attendance_status === 'late') {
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