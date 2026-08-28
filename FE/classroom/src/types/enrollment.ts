export type EnrollmentStatus = 'ENROLLED' | 'CANCELLED';

export interface EnrollmentResponse {
  id: number;
  studentId: number;
  studentUsername: string;
  studentFullName?: string;
  studentEmail: string;
  classroomId: number;
  classroomCode: string;
  status: EnrollmentStatus;
  enrolledAt: string;
  cancelledAt?: string;
}

export interface EnrollStudentRequest {
  studentId: number;
  classroomId: number;
}
