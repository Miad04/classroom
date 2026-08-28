import { useState, useCallback } from "react";
import subjectService from "../services/subject.service";
import type {
  SubjectResponse,
  CreateSubjectRequest,
  UpdateSubjectRequest,
} from "../types/subject";
import { useToast } from "../contexts/ToastContext";

export function useSubjects() {
  const { showToast } = useToast();
  const [subjects, setSubjects] = useState<SubjectResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSubjects = useCallback(async () => {
    try {
      setLoading(true);
      const data = await subjectService.getAllSubjects();
      setSubjects(data);
    } catch {
      showToast("Không thể tải danh sách môn học", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const createSubject = useCallback(async (data: CreateSubjectRequest): Promise<SubjectResponse | null> => {
    try {
      const created = await subjectService.createSubject(data);
      setSubjects((prev) => [...prev, created]);
      showToast("Thêm môn học thành công", "success");
      return created;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Thêm môn học thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const updateSubject = useCallback(async (id: number, data: UpdateSubjectRequest): Promise<SubjectResponse | null> => {
    try {
      const updated = await subjectService.updateSubject(id, data);
      setSubjects((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      showToast("Cập nhật môn học thành công", "success");
      return updated;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Cập nhật thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const deleteSubject = useCallback(async (id: number): Promise<boolean> => {
    try {
      await subjectService.deleteSubject(id);
      setSubjects((prev) => prev.filter((s) => s.id !== id));
      showToast("Đã xóa môn học thành công", "success");
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Xóa môn học thất bại";
      showToast(msg, "error");
      return false;
    }
  }, [showToast]);

  return { subjects, loading, fetchSubjects, createSubject, updateSubject, deleteSubject };
}
