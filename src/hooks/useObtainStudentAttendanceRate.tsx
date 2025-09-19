import { useEffect, useState } from "react";
import { useFilterWorshipAttendanceByStudentAndTimeInterval } from "./worship_attendancesHooks";


interface WeeklyWorship {
  id: string;
  start_date: string;
  end_date: string;
  hogar: string;
}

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

const useObtainStudentAssistanceRate = (student: Student, WeeklyWorship: WeeklyWorship) => {
  const { studentAttendance } = useFilterWorshipAttendanceByStudentAndTimeInterval(student, WeeklyWorship);
  const [data, setData] = useState({ percentage: 0, total: 0, assistance: 0 });

  useEffect(() => {
    if (studentAttendance && WeeklyWorship) {
      const total = studentAttendance.length;
      const studentAssistances = studentAttendance.filter(
        (attendance) => attendance.attendance_status === "on_time" || attendance.attendance_status === "exempt"
      );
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
