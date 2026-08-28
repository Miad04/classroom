import api from "./api";
import type { ClassroomResponse, CreateClassroomRequest, UpdateClassroomRequest } from "../types/classroom";

export const classroomService = {
  getAllClassrooms: async (status?: string): Promise<ClassroomResponse[]> => {
    const params = status ? { status } : undefined;
    const res = await api.get<ClassroomResponse[]>("/classrooms", { params });
    return res.data;
  },

  getClassroomById: async (id: number): Promise<ClassroomResponse> => {
    const res = await api.get<ClassroomResponse>(`/classrooms/${id}`);
    return res.data;
  },

  createClassroom: async (data: CreateClassroomRequest): Promise<ClassroomResponse> => {
    const res = await api.post<ClassroomResponse>("/classrooms", data);
    return res.data;
  },

  updateClassroom: async (id: number, data: UpdateClassroomRequest): Promise<ClassroomResponse> => {
    const res = await api.put<ClassroomResponse>(`/classrooms/${id}`, data);
    return res.data;
  },

  deleteClassroom: async (id: number): Promise<void> => {
    await api.delete(`/classrooms/${id}`);
  },
};

export default classroomService;
