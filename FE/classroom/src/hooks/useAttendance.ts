import { useState, useCallback } from "react";
import attendanceService from "../services/attendance.service";
import timetableService from "../services/timetable.service";
import classroomService from "../services/classroom.service";
import enrollmentService from "../services/enrollment.service";
import type {
  AttendanceReportResponse,
  AttendanceResponse,
  AttendanceStatus,
  BulkMarkAttendanceRequest,
} from "../types/attendance";
import type { TimetableResponse } from "../types/timetable";
import type { ClassroomResponse } from "../types/classroom";
import type { EnrollmentResponse } from "../types/enrollment";
import { useToast } from "../contexts/ToastContext";

export function useAttendance() {
  const { showToast } = useToast();

  const [timetables, setTimetables] = useState<TimetableResponse[]>([]);
  const [classrooms, setClassrooms] = useState<ClassroomResponse[]>([]);
  const [classStudents, setClassStudents] = useState<EnrollmentResponse[]>([]);
  const [sheetData, setSheetData] = useState<Record<number, { status: AttendanceStatus; note: string }>>({});
  const [reportData, setReportData] = useState<AttendanceReportResponse[]>([]);

  const [loadingDeps, setLoadingDeps] = useState(false);
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [savingSheet, setSavingSheet] = useState(false);
  const [loadingReport, setLoadingReport] = useState(false);

  const fetchDependencies = useCallback(async (teacherId?: number) => {
    try {
      setLoadingDeps(true);
      const params = teacherId ? { teacherId } : undefined;
      const [ttList, cList] = await Promise.all([
        timetableService.getTimetables(params),
        classroomService.getAllClassrooms(),
      ]);
      const filteredClassrooms = teacherId
        ? cList.filter((c) => ttList.some((t) => t.classroomId === c.id))
        : cList;
      setTimetables(ttList);
      setClassrooms(filteredClassrooms);
      return { timetables: ttList, classrooms: filteredClassrooms };
    } catch {
      return { timetables: [], classrooms: [] };
    } finally {
      setLoadingDeps(false);
    }
  }, []);

  const loadSheet = useCallback(async (timetableId: number, classroomId: number, date: string) => {
    try {
      setLoadingSheet(true);
      const [enrollments, existingAttendances] = await Promise.all([
        enrollmentService.getEnrollments({ classroomId, status: "ENROLLED" }),
        attendanceService.getAttendances({ timetableId, date }),
      ]);

      setClassStudents(enrollments);

      const attMap = new Map<number, AttendanceResponse>();
      existingAttendances.forEach((a) => attMap.set(a.studentId, a));

      const sheet: Record<number, { status: AttendanceStatus; note: string }> = {};
      enrollments.forEach((en) => {
        const exist = attMap.get(en.studentId);
        sheet[en.studentId] = {
          status: exist ? exist.status : "PRESENT",
          note: exist?.note || "",
        };
      });

      setSheetData(sheet);
    } catch {
      showToast("Lỗi khi tải bảng điểm danh", "error");
    } finally {
      setLoadingSheet(false);
    }
  }, [showToast]);

  const markAll = useCallback((status: AttendanceStatus) => {
    setSheetData((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((key) => {
        updated[Number(key)] = { ...updated[Number(key)], status };
      });
      return updated;
    });
  }, []);

  const updateStudentStatus = useCallback((studentId: number, status: AttendanceStatus) => {
    setSheetData((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], status },
    }));
  }, []);

  const updateStudentNote = useCallback((studentId: number, note: string) => {
    setSheetData((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], note },
    }));
  }, []);

  const saveAttendance = useCallback(async (timetableId: number, date: string): Promise<boolean> => {
    try {
      setSavingSheet(true);
      const items = classStudents.map((en) => ({
        studentId: en.studentId,
        status: sheetData[en.studentId]?.status || "PRESENT",
        note: sheetData[en.studentId]?.note || undefined,
      }));

      const payload: BulkMarkAttendanceRequest = { timetableId, date, items };
      await attendanceService.markAttendances(payload);
      showToast("Lưu bảng điểm danh thành công!", "success");
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Lưu điểm danh thất bại";
      showToast(msg, "error");
      return false;
    } finally {
      setSavingSheet(false);
    }
  }, [classStudents, sheetData, showToast]);

  const fetchReport = useCallback(async (classroomId: number) => {
    try {
      setLoadingReport(true);
      const data = await attendanceService.getAttendanceReport({ classroomId });
      setReportData(data);
    } catch {
      showToast("Lỗi khi tải báo cáo điểm danh", "error");
    } finally {
      setLoadingReport(false);
    }
  }, [showToast]);

  return {
    timetables,
    classrooms,
    classStudents,
    sheetData,
    reportData,
    loadingDeps,
    loadingSheet,
    savingSheet,
    loadingReport,
    fetchDependencies,
    loadSheet,
    markAll,
    updateStudentStatus,
    updateStudentNote,
    saveAttendance,
    fetchReport,
  };
}
