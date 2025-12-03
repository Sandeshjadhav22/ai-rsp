'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export default function RfpListPage() {
  const [rfps, setRfps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient
      .get('/rfps')
      .then(setRfps)
      .catch((err) => setError(err.message || 'Failed to load RFPs'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center text-sm text-slate-500">
        Loading RFPs…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">RFPs</h1>
          <p className="text-sm text-slate-500">
            View all requests for proposal created in the system.
          </p>
        </div>

        <Link
          href="/rfps/new"
          className="inline-flex items-center rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          + Create new RFP
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-md border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
          Error: {error}
        </div>
      )}

      {/* List card */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              All RFPs
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {rfps.length === 0
                ? 'No RFPs created yet.'
                : `${rfps.length} RFP${rfps.length !== 1 ? 's' : ''} total`}
            </p>
          </div>
        </div>

        {rfps.length === 0 ? (
          <div className="px-5 py-6 text-sm text-slate-500">
            You haven’t created any RFPs yet. Click{' '}
            <span className="font-medium text-indigo-600">“Create new RFP”</span>{' '}
            to generate one from natural language.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {rfps.map((rfp) => (
              <li key={rfp._id}>
                <Link
                  href={`/rfps/${rfp._id}`}
                  className="flex items-center justify-between px-5 py-3 hover:bg-slate-50/60"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {rfp.title || 'Untitled RFP'}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                      {rfp.description || 'No description provided.'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">
                      Created{' '}
                      {new Date(rfp.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                    {rfp.budget != null && (
                      <p className="mt-0.5 text-xs font-medium text-slate-700">
                        Budget: {rfp.budget}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );    
}
