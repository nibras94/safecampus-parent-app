export interface Notification {
  id: string;
  student_id: string;
  title: string;
  body: string;
  created_at: string;
}

export interface UserState {
  studentId: string | null;
  isAuthenticated: boolean;
}

export interface AttendanceRecord {
  date: string;
  status: string;
  checkIn?: string;
  checkOut?: string;
}

export interface Student {
  id: string;
  attendanceHistory?: AttendanceRecord[];
}