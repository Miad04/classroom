import api from "./api";
import type { CreateSubjectRequest, SubjectResponse, UpdateSubjectRequest } from "../types/subject";

export const subjectService = {
  getAllSubjects: async (): Promise<SubjectResponse[]> => {
    const res = await api.get<SubjectResponse[]>("/subjects");
    return res.data;
  },

  getSubjectById: async (id: number): Promise<SubjectResponse> => {
    const res = await api.get<SubjectResponse>(`/subjects/${id}`);
    return res.data;
  },

  createSubject: async (data: CreateSubjectRequest): Promise<SubjectResponse> => {
    const res = await api.post<SubjectResponse>("/subjects", data);
    return res.data;
  },

  updateSubject: async (id: number, data: UpdateSubjectRequest): Promise<SubjectResponse> => {
    const res = await api.put<SubjectResponse>(`/subjects/${id}`, data);
    return res.data;
  },

  deleteSubject: async (id: number): Promise<void> => {
    await api.delete(`/subjects/${id}`);
  },
};

export default subjectService;
