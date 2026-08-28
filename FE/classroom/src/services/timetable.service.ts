import api from "./api";
import type { CreateTimetableRequest, TimetableResponse, UpdateTimetableRequest } from "../types/timetable";

export const timetableService = {
  getTimetables: async (params?: {
    classroomId?: number;
    teacherId?: number;
    subjectId?: number;
  }): Promise<TimetableResponse[]> => {
    const res = await api.get<TimetableResponse[]>("/timetables", { params });
    return res.data;
  },

  getTimetableById: async (id: number): Promise<TimetableResponse> => {
    const res = await api.get<TimetableResponse>(`/timetables/${id}`);
    return res.data;
  },

  createTimetable: async (data: CreateTimetableRequest): Promise<TimetableResponse> => {
    const res = await api.post<TimetableResponse>("/timetables", data);
    return res.data;
  },

  updateTimetable: async (id: number, data: UpdateTimetableRequest): Promise<TimetableResponse> => {
    const res = await api.put<TimetableResponse>(`/timetables/${id}`, data);
    return res.data;
  },

  deleteTimetable: async (id: number): Promise<void> => {
    await api.delete(`/timetables/${id}`);
  },
};

export default timetableService;
