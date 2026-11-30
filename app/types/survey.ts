export type SurveyStatus = 'pending' | 'in_progress' | 'approved' | 'rejected';

export interface SurveyRequestItem {
  id: number;
  title: string;
  location: string;
  description: string;
  status: SurveyStatus;
  createdAt: string;
}

export interface SurveyAttachmentItem {
  id: number;
  requestId: number;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  createdAt: string;
}

export interface SurveyServiceSummary {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
}

export interface CreateSurveyPayload {
  title: string;
  location?: string;
  description?: string;
}

export interface SubmitFullSurveyInput extends CreateSurveyPayload {
  serviceIds?: number[];
  files?: File[];
}

export interface SubmitFullSurveyResult {
  survey: SurveyRequestItem;
  attachments: SurveyAttachmentItem[];
  failedFiles: { fileName: string; reason: string }[];
}