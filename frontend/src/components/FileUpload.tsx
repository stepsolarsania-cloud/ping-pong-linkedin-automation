import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';
import { useLeadStore } from '../stores/leadStore';

export const FileUpload: React.FC<{ onUploadSuccess: (sessionId: string) => void }> = ({
  onUploadSuccess,
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [showCompanyInput, setShowCompanyInput] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  const handleFileSelected = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      setPendingFile(file);
      setShowCompanyInput(true);
      setError(null);
    },
    []
  );

  const handleUpload = useCallback(
    async () => {
      if (!pendingFile || !companyName.trim()) {
        setError('Company name is required');
        return;
      }

      setUploading(true);
      setError(null);

      try {
        const result = await apiService.uploadFile(pendingFile, companyName.trim());
        onUploadSuccess(result.sessionId);
        setShowCompanyInput(false);
        setPendingFile(null);
        setCompanyName('');
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setUploading(false);
      }
    },
    [pendingFile, companyName, onUploadSuccess]
  );

  const handleCancel = useCallback(() => {
    setShowCompanyInput(false);
    setPendingFile(null);
    setCompanyName('');
    setError(null);
  }, []);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      handleFileSelected(acceptedFiles);
    },
    [handleFileSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    maxFiles: 1,
    disabled: uploading,
  });

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-4">Upload LinkedIn Export</h2>

      {!showCompanyInput ? (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors
            ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'}
          `}
        >
          <input {...getInputProps()} />

          <div className="flex flex-col items-center gap-4">
            <Upload className="w-12 h-12 text-gray-400" />
            <div>
              <p className="text-lg font-medium mb-2">
                {isDragActive ? 'Drop file here' : 'Drag & drop file here'}
              </p>
              <p className="text-sm text-gray-500">or click to select file</p>
              <p className="text-xs text-gray-400 mt-2">Supports: CSV, XLS, XLSX (Max 10MB)</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="border-2 border-primary-300 rounded-lg p-6 bg-primary-50">
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-1">Selected File:</p>
            <p className="text-lg font-semibold text-gray-900">{pendingFile?.name}</p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Target Company Name <span className="text-red-500">*</span>
            </label>

            {/* Quick Select Buttons */}
            <div className="grid grid-cols-3 gap-3 mb-3">
              <button
                type="button"
                onClick={() => setCompanyName('TrustAxis')}
                className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                  companyName === 'TrustAxis'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                }`}
                disabled={uploading}
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl">🎯</span>
                  <span>TrustAxis</span>
                </div>
                <div className="text-xs mt-1 opacity-75">IAM Services</div>
              </button>

              <button
                type="button"
                onClick={() => setCompanyName('Advanced Mechanix')}
                className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                  companyName === 'Advanced Mechanix'
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-purple-300'
                }`}
                disabled={uploading}
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl">⚙️</span>
                  <span>Advanced Mechanix</span>
                </div>
                <div className="text-xs mt-1 opacity-75">Engineering</div>
              </button>

              <button
                type="button"
                onClick={() => setCompanyName('OptiScheduleAI')}
                className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                  companyName === 'OptiScheduleAI'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-green-300'
                }`}
                disabled={uploading}
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl">🤖</span>
                  <span>OptiScheduleAI</span>
                </div>
                <div className="text-xs mt-1 opacity-75">AI Scheduling</div>
              </button>
            </div>

            {/* Manual Input (Optional) */}
            <div className="relative">
              <input
                id="companyName"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Or type custom company name..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                disabled={uploading}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              💡 Click a button above or type a custom company name
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleUpload}
              disabled={uploading || !companyName.trim()}
              className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {uploading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                  <span>Processing...</span>
                </div>
              ) : (
                'Upload & Process'
              )}
            </button>
            <button
              onClick={handleCancel}
              disabled={uploading}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-red-900">Upload failed</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-1">File Requirements:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-800">
              <li>Export from LinkedIn Sales Navigator</li>
              <li>Must include: Name, Company, Position, Industry, Location</li>
              <li>Recommended: Email, LinkedIn URL, Company Size</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
