export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'EXCUSED' | 'LATE';

export interface AttendanceResponse {
  id: number;
  timetableId: number;
  studentId: number;
  studentUsername: string;
  studentFullName: string;
  date: string;
  status: AttendanceStatus;
  note?: string;
  markedById: number;
  markedByUsername: string;
}

export interface MarkAttendanceItemRequest {
  studentId: number;
  status: AttendanceStatus;
  note?: string;
}

export interface BulkMarkAttendanceRequest {
  timetableId: number;
  date: string;
  items: MarkAttendanceItemRequest[];
}

export interface AttendanceReportResponse {
  studentId: number;
  studentUsername: string;
  studentFullName: string;
  totalSessions: number;
  presentCount: number;
  absentCount: number;
  excusedCount: number;
  lateCount: number;
  attendanceRate: number;
}
