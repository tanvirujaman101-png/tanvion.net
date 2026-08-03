import { Suspense } from 'react';

/**
 * Tanvion.net — Admin Portal Home Page
 *
 * In Phase 08 this will be replaced with the full dashboard layout
 * including sidebar, header, and dashboard widgets.
 */
export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900">Tanvion.net Admin Portal</h1>
        <p className="mt-2 text-gray-600">Enterprise ISP Management Platform — Phase 02 scaffold</p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Customers', value: '—', description: 'Total customers' },
            { title: 'ONUs', value: '—', description: 'Active ONUs' },
            { title: 'OLTs', value: '—', description: 'Online OLTs' },
            { title: 'Revenue', value: '—', description: 'Monthly revenue' },
          ].map((stat) => (
            <div key={stat.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-500">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}