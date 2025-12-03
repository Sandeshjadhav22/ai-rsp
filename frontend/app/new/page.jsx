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
      // If you want to jump straight to detail instead of showing preview:
      // router.push(`/rfps/${rfp._id}`);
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Create RFP from text
          </h1>
          <p className="text-sm text-slate-500">
            Describe what you need in natural language and let AI structure the
            RFP for you.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
        {/* Left: form */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Requirement description
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Include quantities, budget, delivery timeline, and any key specs.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4 px-5 py-4">
            <div>
              <textarea
                rows={8}
                className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Example: We need 20 laptops with 16GB RAM, 512GB SSD, delivery within 10 days. Budget around $2,000 per laptop..."
              />
            </div>

            {error && (
              <p className="rounded-md border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                disabled={generating || !text.trim()}
                className="inline-flex items-center rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {generating ? 'Generating…' : 'Generate RFP'}
              </button>

              <p className="text-xs text-slate-400">
                The RFP will be saved automatically once generated.
              </p>
            </div>
          </form>
        </section>

        {/* Right: preview */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Preview / generated RFP
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Review the AI-structured RFP before working with vendors.
            </p>
          </div>

          <div className="px-5 py-4 space-y-3">
            {!preview && (
              <p className="text-xs text-slate-400">
                Generate an RFP on the left to see it here.
              </p>
            )}

            {preview && (
              <>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">
                    {preview.title || 'Untitled RFP'}
                  </p>
                  <p className="text-xs text-slate-500">
                    Budget:{' '}
                    {preview.budget != null ? `${preview.budget}` : 'N/A'} ·
                    Delivery:{' '}
                    {preview.deliveryTimelineDays != null
                      ? `${preview.deliveryTimelineDays} days`
                      : 'N/A'}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-700 max-h-72 overflow-auto">
                  <pre className="whitespace-pre-wrap break-words">
                    {JSON.stringify(preview, null, 2)}
                  </pre>
                </div>

                <button
                  type="button"
                  onClick={goToDetail}
                  className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Go to RFP detail
                </button>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
