'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Network, 
  Globe, 
  Factory, 
  Map, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function Dashboard() {
  const [expandedSection, setExpandedSection] = useState('');

  const kpis = [
    { label: 'Overdue CAPAs', value: '0', status: 'On Track', icon: ShieldCheck, color: 'text-blue-600' },
    { label: 'User Satisfaction', value: 'High', status: 'On Track', icon: TrendingUp, color: 'text-blue-600' },
    { label: 'OT Network LCM', value: '45%', status: 'In Progress', icon: Network, color: 'text-green-600' },
    { label: 'Critical Risks', value: '4', status: 'Attention', icon: AlertCircle, color: 'text-red-600' },
  ];

  const projects = [
    {
      category: 'Local IT FOD Manufacturing Site',
      icon: Network,
      items: [
        { name: 'LCM OT Network (42 switches)', status: 45, risk: 'Green', due: 'Sept 2026', remark: 'On track for Sept delivery' },
        { name: 'LCM VxRail', status: 20, risk: 'Red', due: 'Oct 2026', remark: 'Owned by global; potential postponement' },
        { name: 'LCM Firewalls', status: 40, risk: 'Green', due: 'Sept 2026', remark: 'Hardware alignment in progress' },
        { name: 'Trailers Connectivity', status: 35, risk: 'Green', due: 'Sept 2026', remark: 'Remaining trailers scope' },
        { name: 'UPS Replacement/Move', status: 10, risk: 'Red', due: 'Nov 2026', remark: 'Dependent on remaining budget' },
        { name: 'Server Rooms Compliance', status: 100, risk: 'Blue', due: 'DONE', remark: 'Standardization/Clean-up complete' },
        { name: 'New SOP Telco Room', status: 5, risk: 'Green', due: 'Oct 2026', remark: '"CLI way" adoption from Clinton' },
      ]
    },
    {
      category: 'Global IT Projects',
      icon: Globe,
      items: [
        { name: 'COLO1 & COLO2 Cutover', status: 100, risk: 'Blue', due: 'DONE', remark: 'Successfully completed' },
      ]
    },
    {
      category: 'Local FOD Business Projects (IT Supported)',
      icon: Factory,
      items: [
        { name: 'Freeze Dryer Expansion', status: 25, risk: 'Green', due: 'Nov 2026', remark: 'Partial install; Full in 2027' },
        { name: 'OT Cyber Security Program', status: 40, risk: 'Green', due: 'Ongoing', remark: '300 VLANs, segmentation, backups' },
        { name: 'MES (Tulip Deployment)', status: 0, risk: 'Green', due: 'Q3 2026', remark: 'Project start scheduled for Q3' },
        { name: 'LES (Lab Vantage)', status: 0, risk: 'Green', due: '2026', remark: 'QC Lab deployment' },
        { name: 'Ignition (PDCS, BMS)', status: 100, risk: 'Blue', due: 'DONE', remark: 'IT implementation complete' },
        { name: 'R&D Rees Network/CSV', status: 50, risk: 'Green', due: 'Ongoing', remark: 'Cabling, FW rules, QC/RD CSV' },
        { name: 'Benching ELN (Wireless)', status: 60, risk: 'Green', due: 'Oct 2026', remark: 'Wireless provisioning in progress' },
        { name: 'QC Lab Systems CSV', status: 30, risk: 'Green', due: 'Dec 2026', remark: 'Multiple systems requiring CSV' },
        { name: 'RD Lab Systems CSV (14)', status: 30, risk: 'Green', due: 'Dec 2026', remark: '14 systems requiring CSV' },
      ]
    },
    {
      category: 'Regional IT Organization Initiatives',
      icon: Map,
      items: [
        { name: 'Site IT Continuity & DR', status: 50, risk: 'Green', due: 'Ongoing', remark: 'Lead: Donovan; Mentor: Mike G' },
        { name: 'RTO Operating Model', status: 40, risk: 'Green', due: 'Ongoing', remark: 'Lead: Todd' },
        { name: 'Global TechOps Intake Process', status: 60, risk: 'Green', due: 'Ongoing', remark: 'Lead: Mark C' },
        { name: 'Business Partnership Maturity', status: 50, risk: 'Green', due: 'Ongoing', remark: 'Lead: Donovan' },
        { name: 'Innovation, Automation, AI', status: 30, risk: 'Green', due: 'Ongoing', remark: 'Lead: Valli' },
        { name: 'Personal & Prof. Development', status: 50, risk: 'Green', due: 'Ongoing', remark: 'All staff' },
      ]
    },
    {
      category: 'Open Topics',
      icon: AlertCircle,
      items: [
        { name: 'Audio System (Lunchroom)', status: 0, risk: 'Red', due: 'TBD', remark: 'CAPEX decision; not in 2026 budget' },
        { name: 'Genetec Standalone Servers', status: 10, risk: 'Red', due: 'TBD', remark: 'Warranty review; risks seen at other sites' },
      ]
    }
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Blue': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Green': return 'bg-green-100 text-green-800 border-green-200';
      case 'Red': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getProgressColor = (risk) => {
    switch (risk) {
      case 'Blue': return 'bg-blue-500';
      case 'Green': return 'bg-green-500';
      case 'Red': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <LayoutDashboard className="text-blue-600" />
            Fort Dodge Manufacturing Site
          </h1>
          <p className="text-gray-500">Executive IT Dashboard | Leadership Team Meeting</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">Reporting Period</div>
          <div className="text-lg font-semibold text-gray-700">May 2026 (6-Week Cycle)</div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-gray-50 ${kpi.color}`}>
              <kpi.icon size={24} />
            </div>
            <div>
              <div className="text-sm text-gray-500 font-medium">{kpi.label}</div>
              <div className="text-xl font-bold text-gray-900">{kpi.value}</div>
              <div className={`text-xs font-bold uppercase ${kpi.color}`}>{kpi.status}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Sections */}
      <div className="space-y-6">
        {projects.map((section, sIdx) => (
          <div key={sIdx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div 
              className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => setExpandedSection(expandedSection === section.category ? '' : section.category)}
            >
              <div className="flex items-center gap-3">
                <section.icon className="text-gray-600" size={20} />
                <h2 className="font-bold text-gray-800 uppercase tracking-wide text-sm">{section.category}</h2>
                <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full font-medium">
                  {section.items.length} Items
                </span>
              </div>
              {expandedSection === section.category ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            {expandedSection === section.category && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                      <th className="px-6 py-4">Project / Initiative Name</th>
                      <th className="px-6 py-4">Status %</th>
                      <th className="px-6 py-4">Risk</th>
                      <th className="px-6 py-4">Due Date</th>
                      <th className="px-6 py-4">Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {section.items.map((item, iIdx) => (
                      <tr key={iIdx} className="hover:bg-blue-50/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-800">{item.name}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-24 bg-gray-100 rounded-full h-2 overflow-hidden">
                              <div 
                                className={`h-full ${getProgressColor(item.risk)} transition-all duration-500`} 
                                style={{ width: `${item.status}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold text-gray-600">{item.status}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRiskColor(item.risk)}`}>
                            {item.risk}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 flex items-center gap-2">
                          <Clock size={14} />
                          {item.due}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 italic">
                          {item.remark}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-400 text-xs">
        <p>Elanco TechOps North America | Fort Dodge Site IT Dashboard</p>
        <p className="mt-1">Confidential - For Internal Leadership Use Only</p>
      </div>
    </div>
  );
}
