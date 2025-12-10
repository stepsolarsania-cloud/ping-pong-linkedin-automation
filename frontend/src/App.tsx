import React, { useState, useEffect } from 'react';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';
import { LeadTable } from './components/LeadTable';
import { Download, RefreshCw } from 'lucide-react';
import { apiService } from './services/api';
import { useLeadStore } from './stores/leadStore';
import type { ProcessingStatusResponse, Lead } from '../../shared/types';

function App() {
  const { currentSession, leads, isGoogleAuthenticated, setCurrentSession, setLeads, setGoogleAuthenticated } =
    useLeadStore();

  const [statusData, setStatusData] = useState<ProcessingStatusResponse | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [exporting, setExporting] = useState(false);

  // Poll for session status
  useEffect(() => {
    if (!currentSession) return;

    const pollInterval = setInterval(async () => {
      try {
        const status = await apiService.getSessionStatus(currentSession.id);
        setStatusData(status);
        setCurrentSession(status.session);

        if (status.session.status === 'completed') {
          clearInterval(pollInterval);
          // Load leads
          const sessionLeads = await apiService.getSessionLeads(currentSession.id);
          setLeads(sessionLeads);
          setShowResults(true);
        }
      } catch (error) {
        console.error('Error polling status:', error);
        clearInterval(pollInterval);
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [currentSession?.id]);

  // Check Google auth status
  useEffect(() => {
    apiService.checkGoogleAuth().then(setGoogleAuthenticated);
  }, []);

  const handleUploadSuccess = async (sessionId: string) => {
    try {
      const status = await apiService.getSessionStatus(sessionId);
      setCurrentSession(status.session);
      setStatusData(status);
      setShowResults(false);
    } catch (error) {
      console.error('Error fetching session:', error);
    }
  };

  const handleExportToSheets = async () => {
    if (!currentSession) return;

    setExporting(true);
    try {
      if (!isGoogleAuthenticated) {
        const authUrl = await apiService.getGoogleAuthUrl();
        window.open(authUrl, '_blank');
        alert('Please authorize Google Sheets access in the new window, then try exporting again.');
        return;
      }

      const result = await apiService.exportToSheets(currentSession.id, {
        createNew: true,
        includeNotQualified: false,
        includeAnalytics: true,
      });

      window.open(result.spreadsheetUrl, '_blank');
      alert(`Successfully exported ${result.leadsExported} leads to Google Sheets!`);
    } catch (error) {
      alert(`Export failed: ${(error as Error).message}`);
    } finally {
      setExporting(false);
    }
  };

  const progress = currentSession
    ? (currentSession.processedLeads / currentSession.totalLeads) * 100
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                IAM Lead Qualifier
              </h1>
              <p className="text-gray-600 mt-1">
                AI-Powered Lead Qualification using Ping-Pong Strategy
              </p>
            </div>
            {currentSession && showResults && (
              <div className="flex gap-3">
                <button
                  onClick={handleExportToSheets}
                  disabled={exporting}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  {exporting ? 'Exporting...' : 'Export to Google Sheets'}
                </button>
                <button
                  onClick={() => {
                    setCurrentSession(null);
                    setLeads([]);
                    setShowResults(false);
                  }}
                  className="btn btn-secondary flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  New Upload
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!currentSession ? (
          <FileUpload onUploadSuccess={handleUploadSuccess} />
        ) : (
          <div className="space-y-6">
            {statusData && <Dashboard session={statusData.session} progress={progress} />}

            {showResults && leads.length > 0 && <LeadTable leads={leads} />}

            {currentSession.status === 'processing' && statusData?.currentLead && (
              <div className="card">
                <div className="flex items-center gap-4">
                  <div className="animate-pulse w-2 h-2 bg-primary-600 rounded-full" />
                  <div>
                    <p className="text-sm text-gray-600">Currently processing:</p>
                    <p className="font-medium">
                      {statusData.currentLead.name} at {statusData.currentLead.company}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600">
          <p>Powered by Claude AI • Built for IAM Services Sales Prospecting</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
