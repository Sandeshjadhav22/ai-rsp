'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';

export default function NewRfpPage() {
  const router = useRouter();
  const [text, setText] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(null);

  async function handleGenerate(e) {
    e.preventDefault();
    setError('');
    setGenerating(true);

    try {
      const rfp = await apiClient.post('/rfps/from-text', { text });
      setPreview(rfp);
     
    } catch (err) {
      setError(err.message || 'Failed to generate RFP');
    } finally {
      setGenerating(false);
    }
  }

  function goToDetail() {
    if (preview?._id) router.push(`/rfps/${preview._id}`);
  }

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Create New RFP
        </h1>
        <p className="mt-1 text-sm font-medium text-gray-500">
          Describe your requirements in natural language and let AI structure the RFP
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
   
        <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="text-base font-semibold text-gray-900">
              Requirements Description
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Include quantities, budget, timeline, and specifications
            </p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-5 p-6">
            <div>
              <label htmlFor="rfp-text" className="sr-only">
                RFP Description
              </label>
              <textarea
                id="rfp-text"
                rows={10}
                className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Example: We need 20 laptops with 16GB RAM, 512GB SSD for our development team. Budget is $40,000 total. Delivery required within 30 days. Payment terms net 30. Must include 1-year warranty and on-site support..."
              />
              <p className="mt-2 text-xs text-gray-500">
                Be specific about quantities, technical requirements, budget constraints, and timelines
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

            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                disabled={generating || !text.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-gray-900"
              >
                {generating ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                    Generating...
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
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Generate RFP
                  </>
                )}
              </button>

              <p className="text-xs font-medium text-gray-400">
                Auto-saved after generation
              </p>
            </div>
          </form>
        </section>

     
        <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="text-base font-semibold text-gray-900">
              Generated RFP Preview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Review the AI-structured output before sending to vendors
            </p>
          </div>

          <div className="p-6">
            {!preview && (
              <div className="flex flex-col items-center justify-center py-12">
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
                <p className="mt-4 text-sm font-medium text-gray-900">
                  No RFP generated yet
                </p>
                <p className="mt-1 text-center text-sm text-gray-500">
                  Enter your requirements and click `&rdquo;`Generate RFP`&rdquo;` to see the structured output here
                </p>
              </div>
            )}

            {preview && (
              <div className="space-y-5">
               
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {preview.title || 'Untitled RFP'}
                    </h3>
                    {preview.description && (
                      <p className="mt-1 text-sm text-gray-600">
                        {preview.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {preview.budget != null && (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">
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
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {preview.budget}
                      </span>
                    )}
                    {preview.deliveryTimelineDays != null && (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">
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
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {preview.deliveryTimelineDays} days
                      </span>
                    )}
                  </div>
                </div>

                
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Structured Data
                  </p>
                  <pre className="max-h-64 overflow-auto text-xs leading-relaxed text-gray-700">
                    {JSON.stringify(preview, null, 2)}
                  </pre>
                </div>

             
                <button
                  type="button"
                  onClick={goToDetail}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all hover:bg-gray-50"
                >
                  View Full RFP Details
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
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}