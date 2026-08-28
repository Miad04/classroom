export type DayOfWeek = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY';
export type Slot = 'SLOT_1' | 'SLOT_2' | 'SLOT_3' | 'SLOT_4';

export interface TimetableResponse {
  id: number;
  classroomId: number;
  classroomCode: string;
  subjectId: number;
  subjectCode: string;
  teacherId: number;
  teacherFullName: string;
  dayOfWeek: DayOfWeek;
  slot: Slot;
  room?: string;
}

export interface CreateTimetableRequest {
  classroomId: number;
  subjectId: number;
  teacherId: number;
  dayOfWeek: DayOfWeek;
  slot: Slot;
  room?: string;
}

export interface UpdateTimetableRequest {
  classroomId: number;
  subjectId: number;
  teacherId: number;
  dayOfWeek: DayOfWeek;
  slot: Slot;
  room?: string;
}
