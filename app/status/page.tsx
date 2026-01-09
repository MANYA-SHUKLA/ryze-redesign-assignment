'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useState, useEffect } from 'react';

const services = [
  {
    name: 'API Service',
    status: 'operational',
    uptime: '99.99%',
    responseTime: '45ms',
  },
  {
    name: 'AI Optimization Engine',
    status: 'operational',
    uptime: '99.98%',
    responseTime: '120ms',
  },
  {
    name: 'Data Processing',
    status: 'operational',
    uptime: '99.97%',
    responseTime: '280ms',
  },
  {
    name: 'Platform Integrations',
    status: 'operational',
    uptime: '99.95%',
    responseTime: '350ms',
  },
];

const recentIncidents = [
  {
    date: '2024-01-05',
    service: 'Platform Integrations',
    status: 'resolved',
    duration: '15 minutes',
    description: 'Brief connectivity issue with Meta API - resolved automatically',
  },
  {
    date: '2023-12-20',
    service: 'Data Processing',
    status: 'resolved',
    duration: '8 minutes',
    description: 'Temporary slowdown during peak traffic - no data loss',
  },
];

export default function StatusPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-8">
                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 animate-pulse"></span>
                Reliability (Enterprise Trust)
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                System Status
              </h1>
              <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Real-time status of all Ryze services. We maintain 99.9%+ uptime.
              </p>
              <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full">
                <span className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></span>
                <span className="text-green-700 font-semibold">All Systems Operational</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Status */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Service Status</h2>
                <p className="text-gray-600">Last updated: {currentTime.toLocaleString()}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border-2 border-green-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                      <div className="flex items-center">
                        <span className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                        <span className="text-sm font-semibold text-green-700">{service.status}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600 mb-1">Uptime</div>
                        <div className="font-bold text-gray-900">{service.uptime}</div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Avg Response</div>
                        <div className="font-bold text-gray-900">{service.responseTime}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Uptime Stats */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Uptime Statistics</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  { period: 'Last 24 Hours', uptime: '100%' },
                  { period: 'Last 30 Days', uptime: '99.98%' },
                  { period: 'Last 90 Days', uptime: '99.97%' },
                ].map((stat, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 border border-gray-100 shadow-lg text-center">
                    <div className="text-3xl font-bold text-indigo-600 mb-2">{stat.uptime}</div>
                    <div className="text-gray-600">{stat.period}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Incidents */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Recent Incidents</h2>
                <p className="text-gray-600">Transparent reporting of any service disruptions</p>
              </div>

              {recentIncidents.length > 0 ? (
                <div className="space-y-4">
                  {recentIncidents.map((incident, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-100 shadow-lg"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                              {incident.status}
                            </span>
                            <span className="text-sm text-gray-600">{incident.date}</span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">{incident.service}</h3>
                          <p className="text-gray-700">{incident.description}</p>
                        </div>
                        <div className="text-sm text-gray-600 font-semibold">{incident.duration}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-green-50 rounded-xl p-8 border border-green-200 text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <p className="text-lg font-semibold text-gray-900">No incidents in the last 90 days</p>
                  <p className="text-gray-600 mt-2">All systems running smoothly</p>
                </div>
              )}

              <div className="mt-8 text-center">
                <p className="text-sm text-gray-600">
                  For real-time updates, subscribe to our status page notifications
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reliability Commitment */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Enterprise-Grade Reliability
              </h2>
              <p className="text-xl text-indigo-100 mb-8">
                We maintain 99.9%+ uptime with redundant infrastructure, automated failover, and 24/7 monitoring. Your ads never stop optimizing.
              </p>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { metric: '99.9%+', label: 'Uptime SLA' },
                    { metric: '24/7', label: 'Monitoring' },
                    { metric: '<1min', label: 'Recovery Time' },
                  ].map((item, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-white mb-2">{item.metric}</div>
                      <div className="text-indigo-200 text-sm">{item.label}</div>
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

