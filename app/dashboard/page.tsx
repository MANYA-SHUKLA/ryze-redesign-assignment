'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { useState } from 'react';

const metrics = [
  { label: 'Total Spend', value: '$24,580', change: '+12.5%', trend: 'up' },
  { label: 'ROAS', value: '4.2x', change: '+18%', trend: 'up' },
  { label: 'CTR', value: '2.8%', change: '+15%', trend: 'up' },
  { label: 'CPC', value: '$0.42', change: '-8%', trend: 'down' },
];

const topCampaigns = [
  { name: 'Summer Sale - Meta', spend: '$8,240', roas: '5.2x', status: 'active' },
  { name: 'Product Launch - Google', spend: '$6,120', roas: '4.8x', status: 'active' },
  { name: 'Brand Awareness - TikTok', spend: '$4,890', roas: '3.9x', status: 'active' },
  { name: 'Retargeting - Meta', spend: '$3,210', roas: '4.5x', status: 'active' },
];

const recentOptimizations = [
  { action: 'Increased budget for top performer', campaign: 'Summer Sale - Meta', impact: '+$1,200 revenue' },
  { action: 'Paused underperforming ad set', campaign: 'Product Launch - Google', impact: 'Saved $450' },
  { action: 'Optimized targeting', campaign: 'Brand Awareness - TikTok', impact: '+25% CTR' },
];

// Performance Graph Component
function PerformanceGraph() {
  // Sample data for 12 days
  const revenueData = [65, 72, 68, 85, 78, 92, 88, 95, 90, 98, 94, 100];
  const spendData = [39, 43, 41, 51, 47, 55, 53, 57, 54, 59, 56, 60];
  const days = Array.from({ length: 12 }, (_, i) => i + 1);
  
  const width = 800;
  const height = 300;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  
  const maxValue = Math.max(...revenueData, ...spendData) * 1.1;
  const minValue = 0;
  const valueRange = maxValue - minValue;
  
  // Convert data points to SVG coordinates
  const getX = (index: number) => (index / (days.length - 1)) * chartWidth;
  const getY = (value: number) => chartHeight - ((value - minValue) / valueRange) * chartHeight;
  
  // Create path strings for lines
  const revenuePath = revenueData
    .map((value, index) => {
      const x = getX(index);
      const y = getY(value);
      return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');
  
  const spendPath = spendData
    .map((value, index) => {
      const x = getX(index);
      const y = getY(value);
      return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');
  
  // Create area paths (for gradient fill)
  const revenueAreaPath = 
    `M ${getX(0)} ${chartHeight} ${revenuePath} L ${getX(days.length - 1)} ${chartHeight} Z`;
  const spendAreaPath = 
    `M ${getX(0)} ${chartHeight} ${spendPath} L ${getX(days.length - 1)} ${chartHeight} Z`;
  
  // Y-axis labels
  const yAxisLabels = 5;
  const yAxisValues = Array.from({ length: yAxisLabels }, (_, i) => {
    const value = minValue + (valueRange / (yAxisLabels - 1)) * i;
    return Math.round(value);
  });
  
  return (
    <div className="w-full overflow-x-auto">
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="revenueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="spendGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9333ea" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#9333ea" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        <g transform={`translate(${padding.left}, ${padding.top})`}>
          {/* Grid lines */}
          {yAxisValues.map((value, index) => {
            const y = getY(value);
            return (
              <g key={index}>
                <line
                  x1={0}
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={-10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill="#6b7280"
                >
                  {value}
                </text>
              </g>
            );
          })}
          
          {/* Area fills */}
          <path
            d={revenueAreaPath}
            fill="url(#revenueGradient)"
          />
          <path
            d={spendAreaPath}
            fill="url(#spendGradient)"
          />
          
          {/* Lines */}
          <path
            d={revenuePath}
            fill="none"
            stroke="#4f46e5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={spendPath}
            fill="none"
            stroke="#9333ea"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Data points */}
          {revenueData.map((value, index) => {
            const x = getX(index);
            const y = getY(value);
            return (
              <circle
                key={`revenue-${index}`}
                cx={x}
                cy={y}
                r="4"
                fill="#4f46e5"
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          {spendData.map((value, index) => {
            const x = getX(index);
            const y = getY(value);
            return (
              <circle
                key={`spend-${index}`}
                cx={x}
                cy={y}
                r="4"
                fill="#9333ea"
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          
          {/* X-axis labels */}
          {days.map((day, index) => {
            const x = getX(index);
            return (
              <text
                key={day}
                x={x}
                y={chartHeight + 20}
                textAnchor="middle"
                fontSize="12"
                fill="#6b7280"
              >
                Day {day}
              </text>
            );
          })}
          
          {/* Y-axis line */}
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={chartHeight}
            stroke="#d1d5db"
            strokeWidth="2"
          />
          
          {/* X-axis line */}
          <line
            x1={0}
            y1={chartHeight}
            x2={chartWidth}
            y2={chartHeight}
            stroke="#d1d5db"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('Last 30 days');

  const handleExportReport = () => {
    // Create report data
    const reportData = {
      period: selectedPeriod,
      generatedAt: new Date().toISOString(),
      metrics: metrics.map(m => ({
        label: m.label,
        value: m.value,
        change: m.change,
        trend: m.trend,
      })),
      topCampaigns: topCampaigns.map(c => ({
        name: c.name,
        spend: c.spend,
        roas: c.roas,
        status: c.status,
      })),
      recentOptimizations: recentOptimizations.map(o => ({
        action: o.action,
        campaign: o.campaign,
        impact: o.impact,
      })),
    };

    // Convert to CSV format
    const csvRows = [];
    
    // Metrics section
    csvRows.push('METRICS');
    csvRows.push('Label,Value,Change,Trend');
    metrics.forEach(m => {
      csvRows.push(`${m.label},${m.value},${m.change},${m.trend}`);
    });
    
    csvRows.push('');
    csvRows.push('TOP CAMPAIGNS');
    csvRows.push('Name,Spend,ROAS,Status');
    topCampaigns.forEach(c => {
      csvRows.push(`${c.name},${c.spend},${c.roas},${c.status}`);
    });
    
    csvRows.push('');
    csvRows.push('RECENT OPTIMIZATIONS');
    csvRows.push('Action,Campaign,Impact');
    recentOptimizations.forEach(o => {
      csvRows.push(`"${o.action}","${o.campaign}","${o.impact}"`);
    });

    const csvContent = csvRows.join('\n');
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `dashboard-report-${selectedPeriod.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
        {/* Dashboard Header */}
        <section className="pt-32 pb-8 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Performance Overview</h1>
                <p className="text-gray-600">Real-time insights into your ad performance</p>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <select 
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white"
                >
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
                <button 
                  onClick={handleExportReport}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Export Report
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics Grid */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-sm text-gray-600 mb-2">{metric.label}</div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                    <div
                      className={`text-sm font-semibold flex items-center ${
                        metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {metric.trend === 'up' ? (
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      )}
                      {metric.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="py-8 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Performance Chart */}
              <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Performance Trend</h2>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-indigo-600 rounded-full mr-2"></div>
                      <span className="text-gray-600">Revenue</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-purple-600 rounded-full mr-2"></div>
                      <span className="text-gray-600">Spend</span>
                    </div>
                  </div>
                </div>
                <div className="h-80 w-full">
                  <PerformanceGraph />
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link
                    href="/dashboard/insights"
                    className="block p-4 bg-indigo-50 rounded-lg border border-indigo-100 hover:bg-indigo-100 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">AI Insights</div>
                        <div className="text-sm text-gray-600">View recommendations</div>
                      </div>
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                  <Link
                    href="/dashboard/creatives"
                    className="block p-4 bg-purple-50 rounded-lg border border-purple-100 hover:bg-purple-100 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">Creative Analysis</div>
                        <div className="text-sm text-gray-600">Review performance</div>
                      </div>
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                  <Link
                    href="/dashboard/reports"
                    className="block p-4 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">Reports</div>
                        <div className="text-sm text-gray-600">Download reports</div>
                      </div>
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top Campaigns & Recent Optimizations */}
        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Top Campaigns */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Campaigns</h2>
                <div className="space-y-4">
                  {topCampaigns.map((campaign, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-600">Spend: {campaign.spend}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-indigo-600">{campaign.roas}</div>
                        <div className="text-xs text-green-600 font-semibold">{campaign.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Optimizations */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent AI Optimizations</h2>
                <div className="space-y-4">
                  {recentOptimizations.map((optimization, index) => (
                    <div key={index} className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 mb-1">{optimization.action}</div>
                          <div className="text-sm text-gray-600 mb-2">{optimization.campaign}</div>
                          <div className="text-sm font-semibold text-green-600">{optimization.impact}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

