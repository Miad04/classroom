import api from "./api";
import type { AttendanceReportResponse, AttendanceResponse, BulkMarkAttendanceRequest } from "../types/attendance";

export const attendanceService = {
  getAttendances: async (params?: {
    timetableId?: number;
    date?: string;
    studentId?: number;
  }): Promise<AttendanceResponse[]> => {
    const res = await api.get<AttendanceResponse[]>("/attendances", { params });
    return res.data;
  },

  markAttendances: async (data: BulkMarkAttendanceRequest): Promise<AttendanceResponse[]> => {
    const res = await api.post<AttendanceResponse[]>("/attendances/mark", data);
    return res.data;
  },

  getAttendanceReport: async (params?: {
    classroomId?: number;
    studentId?: number;
  }): Promise<AttendanceReportResponse[]> => {
    const res = await api.get<AttendanceReportResponse[]>("/attendances/report", { params });
    return res.data;
  },
};

export default attendanceService;
