'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiClient } from '@/lib/api';

type RfpItem = {
  _id?: string;
  name: string;
  quantity: number;
  specs?: string;
};

type Rfp = {
  _id: string;
  title: string;
  budget?: number | string | null;
  deliveryTimelineDays?: number | null;
  paymentTerms?: string | null;
  warranty?: string | null;
  items?: RfpItem[];
};

type Vendor = {
  _id: string;
  name: string;
  email: string;
};

type Proposal = {
  _id: string;
  vendorId?: { name?: string };
  totalPrice?: number | string | null;
  currency?: string | null;
  deliveryDays?: number | null;
  paymentTerms?: string | null;
  warranty?: string | null;
};

type RecommendationScore = {
  vendorId: string;
  vendorName: string;
  score: number | string;
  notes: string;
};

type Recommendation = {
  summary: string;
  reasoning: string;
  scores: RecommendationScore[];
};

type RfpDetailResponse = {
  rfp: Rfp;
  proposals: Proposal[];
};

export default function RfpDetailPage() {
  const params = useParams<{ id: string }>();
  const rfpId = params.id;

  const [data, setData] = useState<RfpDetailResponse | null>(null);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [selectedVendorIds, setSelectedVendorIds] = useState<string[]>([]);
  const [sending, setSending] = useState<boolean>(false);
  const [fetchingEmails, setFetchingEmails] = useState<boolean>(false);
  const [recommending, setRecommending] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(
    null,
  );
  const [error, setError] = useState<string>('');

  async function loadRfp() {
    setError('');
    try {
      const res = await apiClient.get(`/rfps/${rfpId}`);
      setData(res as RfpDetailResponse);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Failed to load RFP');
    }
  }

  async function loadVendors() {
    try {
      const v = await apiClient.get('/vendors');
      setVendors(v as Vendor[]);
    } catch (err) {
  
      console.error(err);
    }
  }

  useEffect(() => {
    if (!rfpId) return;
    void loadRfp();
    void loadVendors();
  }, [rfpId]);

  async function handleSendRfp() {
    setSending(true);
    setError('');
    try {
      await apiClient.post(`/rfps/${rfpId}/send`, {
        vendorIds: selectedVendorIds,
      });
      alert('RFP emails sent');
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Failed to send RFP');
    } finally {
      setSending(false);
    }
  }

  async function handleFetchEmails() {
    setFetchingEmails(true);
    setError('');
    try {
      await apiClient.post('/emails/fetch-latest', {});
      await loadRfp(); 
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Failed to fetch emails');
    } finally {
      setFetchingEmails(false);
    }
  }

  async function handleRecommendation() {
    setRecommending(true);
    setError('');
    try {
      const rec = await apiClient.post(
        `/rfps/${rfpId}/recommendation`,
        {},
      );
      setRecommendation(rec as Recommendation);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Failed to get recommendation');
    } finally {
      setRecommending(false);
    }
  }

  if (!data) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            RFP Details
          </h1>
          <p className="mt-1 text-sm font-medium text-gray-500">
            Loading RFP information...
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
          <p className="text-sm font-medium text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  const { rfp, proposals } = data;

  return (
    <div className="space-y-8">
  
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          {rfp.title}
        </h1>
        <p className="mt-1 text-sm font-medium text-gray-500">
          Review requirements, manage vendors, and compare proposals
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <div className="flex items-start gap-3">
            <svg
              className="h-5 w-5 flex-shrink-0 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr,400px]">
      
        <div className="space-y-6">
     
          <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                RFP Details
              </h2>
              <p className="mt-0.5 text-sm text-gray-500">
                Requirements and specifications
              </p>
            </div>

            <div className="p-6">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Budget
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-gray-900">
                    {rfp.budget ?? 'N/A'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Delivery Timeline
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-gray-900">
                    {rfp.deliveryTimelineDays ?? 'N/A'} days
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Payment Terms
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-gray-900">
                    {rfp.paymentTerms ?? 'N/A'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Warranty
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-gray-900">
                    {rfp.warranty ?? 'N/A'}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Line Items
                </h3>
                <ul className="mt-3 divide-y divide-gray-100 rounded-lg border border-gray-200">
                  {(rfp.items || []).map((item) => (
                    <li
                      key={item._id || item.name}
                      className="px-4 py-3 transition-colors hover:bg-gray-50"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gray-100">
                          <svg
                            className="h-4 w-4 text-gray-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900">
                            {item.quantity} × {item.name}
                          </p>
                          {item.specs && (
                            <p className="mt-0.5 text-xs text-gray-500">
                              {item.specs}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

   
          <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-gray-900">
                    Proposals
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {proposals.length === 0
                      ? 'No proposals received yet'
                      : `${proposals.length} ${
                          proposals.length === 1
                            ? 'proposal'
                            : 'proposals'
                        } received`}
                  </p>
                </div>
                <button
                  onClick={handleFetchEmails}
                  disabled={fetchingEmails}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {fetchingEmails ? (
                    <>
                      <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
                      Fetching...
                    </>
                  ) : (
                    <>
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      Fetch Latest
                    </>
                  )}
                </button>
              </div>
            </div>

            {proposals.length === 0 ? (
              <div className="px-6 py-12">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                    <svg
                      className="h-8 w-8 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-gray-900">
                    No proposals yet
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Fetch latest emails once vendors have responded
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                        Vendor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                        Total Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                        Currency
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                        Delivery Days
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                        Payment Terms
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                        Warranty
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {proposals.map((p) => (
                      <tr
                        key={p._id}
                        className="transition-colors hover:bg-gray-50"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gray-100">
                              <svg
                                className="h-4 w-4 text-gray-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                />
                              </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-900">
                              {p.vendorId?.name || 'Unknown'}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {p.totalPrice ?? '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {p.currency ?? '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {p.deliveryDays ?? '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {p.paymentTerms ?? '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {p.warranty ?? '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

       
        <div className="space-y-6">
      
          <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Send RFP to Vendors
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Select vendors to receive this RFP
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-2">
                {vendors.length === 0 ? (
                  <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-8 text-center">
                    <div className="flex justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                        <svg
                          className="h-6 w-6 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-medium text-gray-900">
                      No vendors available
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Add vendors from the Vendors page first
                    </p>
                  </div>
                ) : (
                  vendors.map((v) => (
                    <label
                      key={v._id}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 transition-colors hover:border-gray-300 hover:bg-white"
                    >
                      <input
                        type="checkbox"
                        value={v._id}
                        checked={selectedVendorIds.includes(v._id)}
                        onChange={(e) => {
                          const id = e.target.value;
                          setSelectedVendorIds((prev) =>
                            prev.includes(id)
                              ? prev.filter((x) => x !== id)
                              : [...prev, id],
                          );
                        }}
                        className="mt-0.5 h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-900/10"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {v.name}
                        </p>
                        <p className="text-xs text-gray-500">{v.email}</p>
                      </div>
                    </label>
                  ))
                )}
              </div>

              <button
                onClick={handleSendRfp}
                disabled={sending || selectedVendorIds.length === 0}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sending ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Send RFP
                  </>
                )}
              </button>
            </div>
          </section>

          {/* AI Recommendation */}
          <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-gray-900">
                    AI Recommendation
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-500">
                    Get intelligent vendor analysis
                  </p>
                </div>
                <button
                  onClick={handleRecommendation}
                  disabled={recommending}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {recommending ? (
                    <>
                      <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Thinking...
                    </>
                  ) : (
                    <>
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                      </svg>
                      Ask AI
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6">
              {!recommendation ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-6 text-center">
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                      <svg
                        className="h-6 w-6 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-medium text-gray-900">
                    No recommendation yet
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Click “Ask AI” to get vendor analysis
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                      Summary
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-900">
                      {recommendation.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                      Reasoning
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {recommendation.reasoning}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                      Vendor Scores
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {recommendation.scores.map((s) => (
                        <li
                          key={s.vendorId}
                          className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900">
                                {s.vendorName}
                              </p>
                              <p className="mt-0.5 text-xs text-gray-500">
                                {s.notes}
                              </p>
                            </div>
                            <span className="ml-3 rounded-full bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white">
                              {s.score}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
