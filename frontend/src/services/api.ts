import axios from 'axios';
import type {
  ApiResponse,
  FileUploadResponse,
  ProcessingStatusResponse,
  Lead,
  ProcessingSession,
  SheetsExportConfig,
  SheetsExportResult,
} from '../../../shared/types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // File upload
  uploadFile: async (file: File, targetCompanyName: string): Promise<FileUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('targetCompanyName', targetCompanyName);

    const { data } = await api.post<ApiResponse<FileUploadResponse>>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!data.success) {
      throw new Error(data.error || 'Upload failed');
    }

    return data.data!;
  },

  // Sessions
  getSessions: async (): Promise<ProcessingSession[]> => {
    const { data } = await api.get<ApiResponse<ProcessingSession[]>>('/sessions');
    return data.data || [];
  },

  getSessionStatus: async (sessionId: string): Promise<ProcessingStatusResponse> => {
    const { data } = await api.get<ApiResponse<ProcessingStatusResponse>>(
      `/sessions/${sessionId}`
    );
    return data.data!;
  },

  getSessionLeads: async (sessionId: string, qualifiedOnly = false): Promise<Lead[]> => {
    const { data} = await api.get<ApiResponse<{ leads: Lead[] }>>(
      `/sessions/${sessionId}/leads`,
      {
        params: { qualified: qualifiedOnly },
      }
    );
    return data.data?.leads || [];
  },

  getSessionAnalytics: async (sessionId: string) => {
    const { data } = await api.get<ApiResponse>(`/sessions/${sessionId}/analytics`);
    return data.data;
  },

  resumeSession: async (sessionId: string): Promise<void> => {
    await api.post(`/sessions/${sessionId}/resume`);
  },

  // Google Sheets
  getGoogleAuthUrl: async (): Promise<string> => {
    const { data } = await api.get<ApiResponse<{ authUrl: string }>>('/sheets/auth');
    return data.data!.authUrl;
  },

  checkGoogleAuth: async (): Promise<boolean> => {
    const { data } = await api.get<ApiResponse<{ authenticated: boolean }>>(
      '/sheets/auth/status'
    );
    return data.data?.authenticated || false;
  },

  exportToSheets: async (
    sessionId: string,
    config: SheetsExportConfig
  ): Promise<SheetsExportResult> => {
    const { data } = await api.post<ApiResponse<SheetsExportResult>>(
      `/sheets/export/${sessionId}`,
      config
    );

    if (!data.success) {
      throw new Error(data.error || 'Export failed');
    }

    return data.data!;
  },
};
