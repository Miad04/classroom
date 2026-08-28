import { useState, useCallback } from "react";
import classroomService from "../services/classroom.service";
import type {
  ClassroomResponse,
  CreateClassroomRequest,
  UpdateClassroomRequest,
} from "../types/classroom";
import { useToast } from "../contexts/ToastContext";

export function useClassrooms() {
  const { showToast } = useToast();
  const [classrooms, setClassrooms] = useState<ClassroomResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchClassrooms = useCallback(async (status?: string) => {
    try {
      setLoading(true);
      const data = await classroomService.getAllClassrooms(
        status && status !== "ALL" ? status : undefined
      );
      setClassrooms(data);
    } catch {
      showToast("Không thể tải danh sách lớp học", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const createClassroom = useCallback(async (data: CreateClassroomRequest): Promise<ClassroomResponse | null> => {
    try {
      const created = await classroomService.createClassroom(data);
      setClassrooms((prev) => [...prev, created]);
      showToast("Thêm lớp học thành công", "success");
      return created;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Thêm lớp học thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const updateClassroom = useCallback(async (id: number, data: UpdateClassroomRequest): Promise<ClassroomResponse | null> => {
    try {
      const updated = await classroomService.updateClassroom(id, data);
      setClassrooms((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      showToast("Cập nhật lớp học thành công", "success");
      return updated;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Cập nhật thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const deleteClassroom = useCallback(async (id: number): Promise<boolean> => {
    try {
      await classroomService.deleteClassroom(id);
      setClassrooms((prev) => prev.filter((c) => c.id !== id));
      showToast("Đã xóa lớp học thành công", "success");
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Xóa lớp học thất bại";
      showToast(msg, "error");
      return false;
    }
  }, [showToast]);

  return { classrooms, loading, fetchClassrooms, createClassroom, updateClassroom, deleteClassroom };
}
