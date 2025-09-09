import React, { useState } from 'react';
import { Search, Filter, Download, Plus, AlertCircle, CheckCircle, Clock, User, BarChart3, TrendingUp, FileText, Calendar } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  client: string;
  qaLead: string;
  qaEngineers: string[];
  healthScore: number;
  status: 'excellent' | 'good' | 'needs-attention' | 'critical';
  lastReview: string;
  nextReview: string;
}

interface Gap {
  id: string;
  projectId: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved';
  assignedTo: string;
  dueDate: string;
  createdDate: string;
}

interface QualityMetric {
  category: string;
  score: number;
  target: number;
  trend: 'up' | 'down' | 'stable';
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'ERP Modernization',
    client: 'TechCorp Inc.',
    qaLead: 'Sarah Johnson',
    qaEngineers: ['Mike Chen', 'Lisa Rodriguez'],
    healthScore: 85,
    status: 'good',
    lastReview: '2024-12-01',
    nextReview: '2025-03-01'
  },
  {
    id: '2',
    name: 'Mobile Banking App',
    client: 'FinanceFirst Bank',
    qaLead: 'David Kumar',
    qaEngineers: ['Anna Smith', 'James Wilson', 'Maria Garcia'],
    healthScore: 92,
    status: 'excellent',
    lastReview: '2024-11-15',
    nextReview: '2025-02-15'
  },
  {
    id: '3',
    name: 'Cloud Migration',
    client: 'RetailMax Ltd.',
    qaLead: 'Sarah Johnson',
    qaEngineers: ['Tom Brown', 'Jennifer Lee'],
    healthScore: 68,
    status: 'needs-attention',
    lastReview: '2024-12-10',
    nextReview: '2025-03-10'
  }
];

const mockGaps: Gap[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Insufficient Test Coverage',
    description: 'Unit test coverage is below 80% target for critical modules',
    severity: 'high',
    status: 'in-progress',
    assignedTo: 'Mike Chen',
    dueDate: '2025-01-15',
    createdDate: '2024-12-01'
  },
  {
    id: '2',
    projectId: '2',
    title: 'Performance Bottleneck',
    description: 'API response times exceed 2s threshold during peak load',
    severity: 'medium',
    status: 'open',
    assignedTo: 'Anna Smith',
    dueDate: '2025-02-01',
    createdDate: '2024-12-05'
  },
  {
    id: '3',
    projectId: '3',
    title: 'Security Vulnerability',
    description: 'Outdated dependencies with known security issues',
    severity: 'high',
    status: 'open',
    assignedTo: 'Tom Brown',
    dueDate: '2024-12-30',
    createdDate: '2024-12-10'
  }
];

const mockMetrics: QualityMetric[] = [
  { category: 'Test Coverage', score: 82, target: 90, trend: 'up' },
  { category: 'Defect Density', score: 0.3, target: 0.2, trend: 'down' },
  { category: 'Code Quality', score: 88, target: 85, trend: 'up' },
  { category: 'Performance', score: 94, target: 90, trend: 'stable' }
];

const mockProjectMetrics: { [key: string]: QualityMetric[] } = {
  '1': [
    { category: 'Test Coverage', score: 78, target: 90, trend: 'up' },
    { category: 'Defect Density', score: 0.4, target: 0.2, trend: 'down' },
    { category: 'Code Quality', score: 85, target: 85, trend: 'stable' },
    { category: 'Performance', score: 89, target: 90, trend: 'up' },
    { category: 'Security Score', score: 92, target: 95, trend: 'up' },
    { category: 'Documentation', score: 75, target: 80, trend: 'stable' }
  ],
  '2': [
    { category: 'Test Coverage', score: 95, target: 90, trend: 'up' },
    { category: 'Defect Density', score: 0.1, target: 0.2, trend: 'up' },
    { category: 'Code Quality', score: 94, target: 85, trend: 'up' },
    { category: 'Performance', score: 98, target: 90, trend: 'stable' },
    { category: 'Security Score', score: 96, target: 95, trend: 'up' },
    { category: 'Documentation', score: 88, target: 80, trend: 'up' }
  ],
  '3': [
    { category: 'Test Coverage', score: 65, target: 90, trend: 'down' },
    { category: 'Defect Density', score: 0.6, target: 0.2, trend: 'down' },
    { category: 'Code Quality', score: 72, target: 85, trend: 'down' },
    { category: 'Performance', score: 85, target: 90, trend: 'stable' },
    { category: 'Security Score', score: 88, target: 95, trend: 'down' },
    { category: 'Documentation', score: 60, target: 80, trend: 'down' }
  ]
};

function App() {
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'gaps' | 'metrics' | 'reports'>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-700 bg-green-100';
      case 'good': return 'text-blue-700 bg-blue-100';
      case 'needs-attention': return 'text-amber-700 bg-amber-100';
      case 'critical': return 'text-red-700 bg-red-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-700 bg-red-100';
      case 'medium': return 'text-amber-700 bg-amber-100';
      case 'low': return 'text-green-700 bg-green-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const getGapStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-700 bg-green-100';
      case 'in-progress': return 'text-blue-700 bg-blue-100';
      case 'open': return 'text-red-700 bg-red-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const filteredProjects = mockProjects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGaps = selectedProject === 'all' 
    ? mockGaps 
    : mockGaps.filter(gap => gap.projectId === selectedProject);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Quality Review Dashboard</h1>
                <p className="text-sm text-gray-600">Q4 2024 Quality Assessment</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </button>
              <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Plus className="h-4 w-4 mr-2" />
                New Review
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'gaps', 'metrics', 'reports'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors duration-200 ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
              />
            </div>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 w-full sm:w-48"
            >
              <option value="all">All Projects</option>
              {mockProjects.map(project => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </div>
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {selectedProject === 'all' ? (
              <>
                {/* Key Metrics Cards - All Projects */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <FileText className="h-6 w-6 text-gray-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Projects</dt>
                            <dd className="text-lg font-medium text-gray-900">{mockProjects.length}</dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <AlertCircle className="h-6 w-6 text-red-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Open Gaps</dt>
                            <dd className="text-lg font-medium text-gray-900">
                              {mockGaps.filter(gap => gap.status === 'open').length}
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <TrendingUp className="h-6 w-6 text-green-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Avg Health Score</dt>
                            <dd className="text-lg font-medium text-gray-900">
                              {Math.round(mockProjects.reduce((acc, p) => acc + p.healthScore, 0) / mockProjects.length)}%
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <Calendar className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">Due Reviews</dt>
                            <dd className="text-lg font-medium text-gray-900">2</dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Projects Table */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Project Health Overview</h3>
                  </div>
                  <ul className="divide-y divide-gray-200">
                    {filteredProjects.map((project) => (
                      <li key={project.id} className="px-4 py-4 hover:bg-gray-50 transition-colors duration-150">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 flex-1">
                            <div className="flex-shrink-0">
                              <div className={`h-10 w-10 rounded-full flex items-center justify-center ${getStatusColor(project.status)}`}>
                                {project.healthScore}%
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{project.name}</p>
                              <p className="text-sm text-gray-500">{project.client}</p>
                            </div>
                            <div className="hidden sm:flex items-center space-x-6">
                              <div>
                                <p className="text-sm text-gray-900">QA Lead</p>
                                <p className="text-sm text-gray-500">{project.qaLead}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-900">Engineers</p>
                                <p className="text-sm text-gray-500">{project.qaEngineers.length} assigned</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-900">Next Review</p>
                                <p className="text-sm text-gray-500">{project.nextReview}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(project.status)}`}>
                              {project.status.replace('-', ' ')}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              // Project-Specific Overview
              (() => {
                const currentProject = mockProjects.find(p => p.id === selectedProject);
                const projectGaps = mockGaps.filter(gap => gap.projectId === selectedProject);
                const openGaps = projectGaps.filter(gap => gap.status === 'open');
                const inProgressGaps = projectGaps.filter(gap => gap.status === 'in-progress');
                const resolvedGaps = projectGaps.filter(gap => gap.status === 'resolved');
                const highSeverityGaps = projectGaps.filter(gap => gap.severity === 'high');
                
                if (!currentProject) return null;
                
                return (
                  <>
                    {/* Project Header */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`h-16 w-16 rounded-full flex items-center justify-center text-xl font-bold ${getStatusColor(currentProject.status)}`}>
                            {currentProject.healthScore}%
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-gray-900">{currentProject.name}</h2>
                            <p className="text-lg text-gray-600">{currentProject.client}</p>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium capitalize mt-2 ${getStatusColor(currentProject.status)}`}>
                              {currentProject.status.replace('-', ' ')}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Last Review</p>
                          <p className="text-lg font-medium text-gray-900">{currentProject.lastReview}</p>
                          <p className="text-sm text-gray-500 mt-2">Next Review</p>
                          <p className="text-lg font-medium text-gray-900">{currentProject.nextReview}</p>
                        </div>
                      </div>
                    </div>

                    {/* Project Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <AlertCircle className="h-6 w-6 text-red-400" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                              <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">Open Gaps</dt>
                                <dd className="text-lg font-medium text-gray-900">{openGaps.length}</dd>
                              </dl>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <Clock className="h-6 w-6 text-blue-400" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                              <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">In Progress</dt>
                                <dd className="text-lg font-medium text-gray-900">{inProgressGaps.length}</dd>
                              </dl>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <CheckCircle className="h-6 w-6 text-green-400" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                              <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">Resolved</dt>
                                <dd className="text-lg font-medium text-gray-900">{resolvedGaps.length}</dd>
                              </dl>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="p-5">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <AlertCircle className="h-6 w-6 text-red-500" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                              <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">High Priority</dt>
                                <dd className="text-lg font-medium text-gray-900">{highSeverityGaps.length}</dd>
                              </dl>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Team Information */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Project Team</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-medium text-gray-500 mb-2">QA Lead</h4>
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <User className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">{currentProject.qaLead}</p>
                              <p className="text-xs text-gray-500">Lead Quality Assurance</p>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-500 mb-2">QA Engineers ({currentProject.qaEngineers.length})</h4>
                          <div className="space-y-2">
                            {currentProject.qaEngineers.map((engineer, index) => (
                              <div key={index} className="flex items-center space-x-3">
                                <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                                  <User className="h-4 w-4 text-gray-600" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{engineer}</p>
                                  <p className="text-xs text-gray-500">QA Engineer</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recent Gaps for This Project */}
                    {projectGaps.length > 0 && (
                      <div className="bg-white shadow overflow-hidden sm:rounded-md">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                          <div className="flex justify-between items-center">
                            <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Quality Gaps</h3>
                            <button 
                              onClick={() => setActiveTab('gaps')}
                              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                              View All Gaps →
                            </button>
                          </div>
                        </div>
                        <ul className="divide-y divide-gray-200">
                          {projectGaps.slice(0, 3).map((gap) => (
                            <li key={gap.id} className="px-4 py-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 flex-1">
                                  <div className="flex-shrink-0">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getSeverityColor(gap.severity)}`}>
                                      {gap.severity}
                                    </span>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">{gap.title}</p>
                                    <p className="text-sm text-gray-500 truncate">{gap.description}</p>
                                  </div>
                                  <div className="hidden sm:flex items-center space-x-4">
                                    <div>
                                      <p className="text-sm text-gray-900">Assigned To</p>
                                      <p className="text-sm text-gray-500">{gap.assignedTo}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-900">Due Date</p>
                                      <p className="text-sm text-gray-500">{gap.dueDate}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getGapStatusColor(gap.status)}`}>
                                    {gap.status.replace('-', ' ')}
                                  </span>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                );
              })()
            )}
          </div>
        )}

        {/* Gaps Tab */}
        {activeTab === 'gaps' && (
          <div className="space-y-6">
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">Quality Gaps & Action Items</h3>
                  <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Gap
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gap</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredGaps.map((gap) => (
                      <tr key={gap.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{gap.title}</div>
                            <div className="text-sm text-gray-500">{gap.description}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getSeverityColor(gap.severity)}`}>
                            {gap.severity}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getGapStatusColor(gap.status)}`}>
                            {gap.status.replace('-', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <User className="h-4 w-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">{gap.assignedTo}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {gap.dueDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                          <button className="text-red-600 hover:text-red-900">Close</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Metrics Tab */}
        {activeTab === 'metrics' && (
          <div className="space-y-6">
            {selectedProject === 'all' ? (
              <>
                {/* Overall Portfolio Metrics */}
                <div className="bg-white shadow rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Portfolio Quality Metrics</h3>
                  <p className="text-sm text-gray-600 mb-6">Aggregated quality metrics across all active projects</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockMetrics.map((metric, index) => (
                    <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
                      <div className="p-5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-medium text-gray-900">{metric.category}</h3>
                          <div className={`flex items-center ${
                            metric.trend === 'up' ? 'text-green-500' :
                            metric.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                          }`}>
                            <TrendingUp className={`h-4 w-4 ${
                              metric.trend === 'down' ? 'transform rotate-180' : ''
                            }`} />
                          </div>
                        </div>
                        <div className="mt-4">
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Current: {metric.score}{metric.category === 'Defect Density' ? ' defects/KLOC' : '%'}</span>
                            <span>Target: {metric.target}{metric.category === 'Defect Density' ? ' defects/KLOC' : '%'}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                metric.category === 'Defect Density' 
                                  ? (metric.score <= metric.target ? 'bg-green-500' : 'bg-red-500')
                                  : (metric.score >= metric.target ? 'bg-green-500' : 'bg-blue-500')
                              }`}
                              style={{ 
                                width: metric.category === 'Defect Density' 
                                  ? `${Math.min((metric.target / metric.score) * 100, 100)}%`
                                  : `${Math.min((metric.score / metric.target) * 100, 100)}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              (() => {
                const currentProject = mockProjects.find(p => p.id === selectedProject);
                const projectMetrics = mockProjectMetrics[selectedProject] || [];
                
                if (!currentProject) return null;
                
                return (
                  <>
                    {/* Project-Specific Metrics Header */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{currentProject.name} - Quality Metrics</h3>
                          <p className="text-sm text-gray-600 mt-1">Detailed quality assessment for {currentProject.client}</p>
                        </div>
                        <div className="text-right">
                          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentProject.status)}`}>
                            Overall Health: {currentProject.healthScore}%
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Project Quality Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {projectMetrics.map((metric, index) => (
                        <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
                          <div className="p-5">
                            <div className="flex items-center justify-between">
                              <h4 className="text-md font-medium text-gray-900">{metric.category}</h4>
                              <div className={`flex items-center ${
                                metric.trend === 'up' ? 'text-green-500' :
                                metric.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                              }`}>
                                <TrendingUp className={`h-4 w-4 ${
                                  metric.trend === 'down' ? 'transform rotate-180' : ''
                                }`} />
                              </div>
                            </div>
                            <div className="mt-4">
                              <div className="flex justify-between text-sm text-gray-600 mb-2">
                                <span>Current: {metric.score}{metric.category === 'Defect Density' ? ' defects/KLOC' : '%'}</span>
                                <span>Target: {metric.target}{metric.category === 'Defect Density' ? ' defects/KLOC' : '%'}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    metric.category === 'Defect Density' 
                                      ? (metric.score <= metric.target ? 'bg-green-500' : 'bg-red-500')
                                      : (metric.score >= metric.target ? 'bg-green-500' : 'bg-blue-500')
                                  }`}
                                  style={{ 
                                    width: metric.category === 'Defect Density' 
                                      ? `${Math.min((metric.target / metric.score) * 100, 100)}%`
                                      : `${Math.min((metric.score / metric.target) * 100, 100)}%`
                                  }}
                                ></div>
                              </div>
                              <div className="mt-2 text-xs text-gray-500">
                                {metric.category === 'Defect Density' 
                                  ? (metric.score <= metric.target ? 'Meeting target' : 'Above target')
                                  : (metric.score >= metric.target ? 'Meeting target' : 'Below target')
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Quality Insights for Selected Project */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Quality Insights & Recommendations</h4>
                      <div className="space-y-4">
                        {(() => {
                          const belowTargetMetrics = projectMetrics.filter(m => 
                            m.category === 'Defect Density' ? m.score > m.target : m.score < m.target
                          );
                          const excellentMetrics = projectMetrics.filter(m => 
                            m.category === 'Defect Density' ? m.score <= m.target : m.score >= m.target
                          );
                          
                          return (
                            <>
                              {excellentMetrics.length > 0 && (
                                <div className="p-4 bg-green-50 rounded-lg">
                                  <div className="flex items-center">
                                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                                    <h5 className="text-sm font-medium text-green-800">Performing Well</h5>
                                  </div>
                                  <p className="text-sm text-green-700 mt-1">
                                    {excellentMetrics.map(m => m.category).join(', ')} are meeting or exceeding targets.
                                  </p>
                                </div>
                              )}
                              
                              {belowTargetMetrics.length > 0 && (
                                <div className="p-4 bg-amber-50 rounded-lg">
                                  <div className="flex items-center">
                                    <AlertCircle className="h-5 w-5 text-amber-500 mr-2" />
                                    <h5 className="text-sm font-medium text-amber-800">Needs Attention</h5>
                                  </div>
                                  <p className="text-sm text-amber-700 mt-1">
                                    {belowTargetMetrics.map(m => m.category).join(', ')} require improvement to meet quality targets.
                                  </p>
                                </div>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </>
                );
              })()
            )}
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Generate Reports</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors duration-200">
                <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Quality Summary Report</p>
                <p className="text-xs text-gray-500 mt-1">Executive summary of all projects</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors duration-200">
                <BarChart3 className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Detailed Analytics</p>
                <p className="text-xs text-gray-500 mt-1">Comprehensive metrics and trends</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors duration-200">
                <AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Action Items Report</p>
                <p className="text-xs text-gray-500 mt-1">Outstanding gaps and assignments</p>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;