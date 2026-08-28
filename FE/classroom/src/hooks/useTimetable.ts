import { useState, useCallback } from "react";
import timetableService from "../services/timetable.service";
import classroomService from "../services/classroom.service";
import subjectService from "../services/subject.service";
import accountService from "../services/account.service";
import type { TimetableResponse, CreateTimetableRequest, UpdateTimetableRequest } from "../types/timetable";
import type { ClassroomResponse } from "../types/classroom";
import type { SubjectResponse } from "../types/subject";
import type { AccountResponse } from "../types/account";
import { useToast } from "../contexts/ToastContext";

export function useTimetable() {
  const { showToast } = useToast();

  const [timetables, setTimetables] = useState<TimetableResponse[]>([]);
  const [classrooms, setClassrooms] = useState<ClassroomResponse[]>([]);
  const [subjects, setSubjects] = useState<SubjectResponse[]>([]);
  const [teachers, setTeachers] = useState<AccountResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDependencies = useCallback(async () => {
    try {
      const [cls, subs, accs] = await Promise.all([
        classroomService.getAllClassrooms(),
        subjectService.getAllSubjects(),
        accountService.getAllAccounts().catch(() => [] as AccountResponse[]),
      ]);
      setClassrooms(cls);
      setSubjects(subs);
      setTeachers(accs.filter((a) => a.roles.includes("ROLE_TEACHER")));
    } catch {
      // silently ignore — optional data
    }
  }, []);

  const fetchTimetables = useCallback(async (classroomId?: number) => {
    try {
      setLoading(true);
      const params = classroomId ? { classroomId } : undefined;
      const data = await timetableService.getTimetables(params);
      setTimetables(data);
    } catch {
      showToast("Không thể tải thời khóa biểu", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const createTimetable = useCallback(async (data: CreateTimetableRequest): Promise<TimetableResponse | null> => {
    try {
      const created = await timetableService.createTimetable(data);
      setTimetables((prev) => [...prev, created]);
      showToast("Thêm lịch học thành công", "success");
      return created;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Thêm lịch học thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const updateTimetable = useCallback(async (id: number, data: UpdateTimetableRequest): Promise<TimetableResponse | null> => {
    try {
      const updated = await timetableService.updateTimetable(id, data);
      setTimetables((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      showToast("Cập nhật lịch học thành công", "success");
      return updated;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Cập nhật thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const deleteTimetable = useCallback(async (id: number): Promise<boolean> => {
    try {
      await timetableService.deleteTimetable(id);
      setTimetables((prev) => prev.filter((t) => t.id !== id));
      showToast("Đã xóa slot lịch học thành công", "success");
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Xóa lịch học thất bại";
      showToast(msg, "error");
      return false;
    }
  }, [showToast]);

  return {
    timetables,
    classrooms,
    subjects,
    teachers,
    loading,
    fetchDependencies,
    fetchTimetables,
    createTimetable,
    updateTimetable,
    deleteTimetable,
  };
}
