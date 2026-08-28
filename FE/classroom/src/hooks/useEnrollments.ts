import { useState, useCallback } from "react";
import enrollmentService from "../services/enrollment.service";
import type { EnrollmentResponse, EnrollStudentRequest } from "../types/enrollment";
import { useToast } from "../contexts/ToastContext";

export function useEnrollments() {
  const { showToast } = useToast();
  const [enrollments, setEnrollments] = useState<EnrollmentResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchEnrollments = useCallback(async (classroomId?: number, studentId?: number) => {
    try {
      setLoading(true);
      const data = await enrollmentService.getEnrollments({ classroomId, studentId });
      setEnrollments(data);
      return data;
    } catch {
      showToast("Không thể tải danh sách ghi danh", "error");
      return [];
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const enrollStudent = useCallback(async (payload: EnrollStudentRequest): Promise<EnrollmentResponse | null> => {
    try {
      const res = await enrollmentService.enrollStudent(payload);
      showToast(`Ghi danh học sinh ${res.studentFullName || res.studentUsername} thành công`, "success");
      // Refetch is handled by the page after success
      return res;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Ghi danh thất bại";
      showToast(msg, "error");
      return null;
    }
  }, [showToast]);

  const cancelEnrollment = useCallback(async (id: number, studentName: string): Promise<boolean> => {
    try {
      await enrollmentService.cancelEnrollment(id);
      setEnrollments((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: "CANCELLED" } : e))
      );
      showToast(`Đã hủy ghi danh cho ${studentName}`, "success");
      return true;
    } catch {
      showToast("Hủy ghi danh thất bại", "error");
      return false;
    }
  }, [showToast]);

  return { enrollments, loading, fetchEnrollments, enrollStudent, cancelEnrollment };
}
