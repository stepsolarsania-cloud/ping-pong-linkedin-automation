import React from 'react';
import { Users, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';
import type { ProcessingSession } from '../../../shared/types';

interface DashboardProps {
  session: ProcessingSession;
  progress: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ session, progress }) => {
  const qualificationRate =
    session.totalLeads > 0 ? (session.qualifiedLeads / session.totalLeads) * 100 : 0;

  const stats = [
    {
      label: 'Total Leads',
      value: session.totalLeads,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Qualified',
      value: session.qualifiedLeads,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Not Qualified',
      value: session.notQualifiedLeads,
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      label: 'Pending',
      value: session.totalLeads - session.processedLeads,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Processing: {session.fileName}</h2>
            <p className="text-gray-600 mt-1">
              Session ID: <span className="font-mono text-sm">{session.id}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                session.status === 'completed'
                  ? 'bg-green-100 text-green-800'
                  : session.status === 'processing'
                    ? 'bg-blue-100 text-blue-800'
                    : session.status === 'failed'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
              }`}
            >
              {session.status.toUpperCase()}
            </div>
          </div>
        </div>

        {session.status === 'processing' && (
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600">Progress</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-primary-600 h-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {session.processedLeads} of {session.totalLeads} leads processed
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {session.qualifiedLeads > 0 && (
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-purple-100">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Qualification Rate</p>
              <p className="text-2xl font-bold">{qualificationRate.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
