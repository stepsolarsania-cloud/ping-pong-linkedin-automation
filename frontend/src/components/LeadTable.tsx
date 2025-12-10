import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, Building } from 'lucide-react';
import type { Lead } from '../../../shared/types';

interface LeadTableProps {
  leads: Lead[];
  onSelectLead?: (lead: Lead) => void;
}

export const LeadTable: React.FC<LeadTableProps> = ({ leads, onSelectLead }) => {
  const [sortField, setSortField] = useState<'name' | 'leadScore' | 'company'>('leadScore');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [filter, setFilter] = useState<'all' | 'qualified' | 'not_qualified'>('all');

  const filteredLeads = leads.filter((lead) => {
    if (filter === 'all') return true;
    return lead.qualificationStatus === filter;
  });

  const sortedLeads = [...filteredLeads].sort((a, b) => {
    let aVal, bVal;

    if (sortField === 'leadScore') {
      aVal = a.analysis?.leadScore || 0;
      bVal = b.analysis?.leadScore || 0;
    } else if (sortField === 'name') {
      aVal = a.name;
      bVal = b.name;
    } else {
      aVal = a.companyName;
      bVal = b.companyName;
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Lead Results</h2>

        <div className="flex gap-2">
          {(['all', 'qualified', 'not_qualified'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status === 'all'
                ? 'All'
                : status === 'qualified'
                  ? 'Qualified'
                  : 'Not Qualified'}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Name</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Company</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Position</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Industry</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Score</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Classification</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Priority</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedLeads.map((lead) => (
              <tr
                key={lead.id}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                onClick={() => onSelectLead?.(lead)}
              >
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium">{lead.name}</p>
                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      {lead.location}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-gray-400" />
                    <span>{lead.companyName}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{lead.jobPosition}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{lead.industry}</td>
                <td className="py-3 px-4 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full text-sm font-bold ${
                      (lead.analysis?.leadScore || 0) >= 75
                        ? 'bg-green-100 text-green-700'
                        : (lead.analysis?.leadScore || 0) >= 60
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {lead.analysis?.leadScore || 0}
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`badge ${
                      lead.analysis?.classification === 'ping'
                        ? 'badge-success'
                        : lead.analysis?.classification === 'pong'
                          ? 'badge-info'
                          : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {lead.analysis?.classification?.toUpperCase() || 'N/A'}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`badge ${
                      lead.analysis?.priorityLevel === 'high'
                        ? 'badge-danger'
                        : lead.analysis?.priorityLevel === 'medium'
                          ? 'badge-warning'
                          : 'badge-info'
                    }`}
                  >
                    {lead.analysis?.priorityLevel?.toUpperCase() || 'N/A'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    {lead.email && (
                      <a
                        href={`mailto:${lead.email}`}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Mail className="w-4 h-4 text-gray-600" />
                      </a>
                    )}
                    <a
                      href={lead.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4 text-gray-600" />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedLeads.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No leads to display</p>
        </div>
      )}
    </div>
  );
};
