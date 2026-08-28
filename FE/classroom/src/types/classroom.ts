export type ClassStatus = 'STUDYING' | 'PAUSED' | 'FINISHED';

export interface ClassroomResponse {
  id: number;
  code: string;
  status: ClassStatus;
  startDate?: string;
  endDate?: string;
  capacity: number;
  currentEnrollments: number;
}

export interface CreateClassroomRequest {
  code: string;
  status?: ClassStatus;
  startDate?: string;
  endDate?: string;
  capacity: number;
}

export interface UpdateClassroomRequest {
  code: string;
  status?: ClassStatus;
  startDate?: string;
  endDate?: string;
  capacity: number;
}
