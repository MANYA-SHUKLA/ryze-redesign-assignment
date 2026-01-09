import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const reports = [
  {
    id: 1,
    name: 'Weekly Performance Report',
    type: 'Performance',
    date: '2024-01-15',
    period: 'Jan 8 - Jan 14, 2024',
    status: 'ready',
    size: '2.4 MB',
  },
  {
    id: 2,
    name: 'Monthly ROAS Analysis',
    type: 'ROAS',
    date: '2024-01-01',
    period: 'December 2023',
    status: 'ready',
    size: '3.1 MB',
  },
  {
    id: 3,
    name: 'Campaign Health Dashboard',
    type: 'Health',
    date: '2024-01-14',
    period: 'Last 30 Days',
    status: 'ready',
    size: '1.8 MB',
  },
  {
    id: 4,
    name: 'Creative Performance Report',
    type: 'Creative',
    date: '2024-01-13',
    period: 'Last 7 Days',
    status: 'ready',
    size: '2.9 MB',
  },
  {
    id: 5,
    name: 'Budget Allocation Analysis',
    type: 'Budget',
    date: '2024-01-12',
    period: 'Q4 2023',
    status: 'ready',
    size: '4.2 MB',
  },
  {
    id: 6,
    name: 'Weekly Performance Report',
    type: 'Performance',
    date: '2024-01-08',
    period: 'Jan 1 - Jan 7, 2024',
    status: 'ready',
    size: '2.3 MB',
  },
];

const scheduledReports = [
  {
    name: 'Weekly Performance Report',
    frequency: 'Weekly',
    nextRun: '2024-01-22',
    recipients: 3,
  },
  {
    name: 'Monthly ROAS Analysis',
    frequency: 'Monthly',
    nextRun: '2024-02-01',
    recipients: 5,
  },
];

export default function ReportsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
        {/* Page Header */}
        <section className="pt-32 pb-8 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gray-600">Dashboard</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-900 font-semibold">Reports</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Automated Reports</h1>
              <p className="text-gray-600">Download and schedule automated performance reports</p>
            </div>
          </div>
        </section>

        {/* Reports List */}
        <section className="py-8 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Available Reports</h2>
              <p className="text-sm text-gray-600 mt-1">All Types</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
              <div className="divide-y divide-gray-200">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="p-6 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-gray-900">{report.name}</h3>
                          <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-semibold">
                            {report.type}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">{report.period}</div>
                        <div className="text-xs text-gray-500 mt-1">Generated: {report.date} • {report.size}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-4 py-2 text-indigo-600 rounded-lg text-sm font-semibold">Preview</span>
                      <span className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-sm font-semibold">Download</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scheduled Reports */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Scheduled Reports</h2>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {scheduledReports.map((report, index) => (
                    <div key={index} className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-bold text-gray-900">{report.name}</h3>
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                              {report.frequency}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            Next run: {report.nextRun} • Sent to {report.recipients} recipients
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-4 py-2 text-gray-600 rounded-lg text-sm font-semibold">Edit</span>
                        <span className="px-4 py-2 text-red-600 rounded-lg text-sm font-semibold">Pause</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Report Templates */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Report Templates</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: 'Executive Summary', icon: '📊', description: 'High-level overview for stakeholders' },
                  { name: 'Detailed Analysis', icon: '📈', description: 'Comprehensive performance breakdown' },
                  { name: 'Custom Report', icon: '⚙️', description: 'Build your own report template' },
                ].map((template, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
                  >
                    <div className="text-4xl mb-4">{template.icon}</div>
                    <h3 className="font-bold text-gray-900 mb-2">{template.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                    <div className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold text-center">
                      Use Template
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

