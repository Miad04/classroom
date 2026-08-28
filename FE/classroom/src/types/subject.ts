export interface SubjectResponse {
  id: number;
  code: string;
  description?: string;
}

export interface CreateSubjectRequest {
  code: string;
  description?: string;
}

export interface UpdateSubjectRequest {
  code: string;
  description?: string;
}
