import api from "./api";
import type { EnrollStudentRequest, EnrollmentResponse } from "../types/enrollment";

export const enrollmentService = {
  getEnrollments: async (params?: {
    classroomId?: number;
    studentId?: number;
    status?: string;
  }): Promise<EnrollmentResponse[]> => {
    const res = await api.get<EnrollmentResponse[]>("/enrollments", { params });
    return res.data;
  },

  getEnrollmentById: async (id: number): Promise<EnrollmentResponse> => {
    const res = await api.get<EnrollmentResponse>(`/enrollments/${id}`);
    return res.data;
  },

  enrollStudent: async (data: EnrollStudentRequest): Promise<EnrollmentResponse> => {
    const res = await api.post<EnrollmentResponse>("/enrollments", data);
    return res.data;
  },

  cancelEnrollment: async (id: number): Promise<EnrollmentResponse> => {
    const res = await api.put<EnrollmentResponse>(`/enrollments/${id}/cancel`);
    return res.data;
  },
};

export default enrollmentService;
