'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { apiClient } from '@/lib/api';

type Vendor = {
  _id: string;
  name: string;
  email: string;
  notes?: string;
  createdAt: string;
};

type VendorFormState = {
  name: string;
  email: string;
  notes: string;
};

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [form, setForm] = useState<VendorFormState>({
    name: '',
    email: '',
    notes: '',
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [tableError, setTableError] = useState<string>('');

  async function loadVendors() {
    setLoading(true);
    setTableError('');
    try {
      const data = await apiClient.get('/vendors');
      setVendors(data as Vendor[]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setTableError(err.message ?? 'Failed to load vendors');
      } else {
        setTableError('Failed to load vendors');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadVendors();
  }, []);

  function resetForm() {
    setForm({ name: '', email: '', notes: '' });
    setEditingId(null);
    setError('');
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (!form.name.trim() || !form.email.trim()) {
      setError('Name and email are required.');
      setSubmitting(false);
      return;
    }

    try {
      if (editingId) {
        await apiClient.put(`/vendors/${editingId}`, form);
      } else {
        await apiClient.post('/vendors', form);
      }
      await loadVendors();
      resetForm();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message ?? 'Failed to save vendor');
      } else {
        setError('Failed to save vendor');
      }
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(vendor: Vendor) {
    setEditingId(vendor._id);
    setForm({
      name: vendor.name,
      email: vendor.email,
      notes: vendor.notes || '',
    });
    setError('');
  }

  async function handleDelete(id: string) {
    const ok = window.confirm('Remove this vendor?');
    if (!ok) return;

    try {
      await apiClient.del(`/vendors/${id}`);
      setVendors((prev) => prev.filter((v) => v._id !== id));
    } catch (err: unknown) {
      if (err instanceof Error) {
        setTableError(err.message ?? 'Failed to delete vendor');
      } else {
        setTableError('Failed to delete vendor');
      }
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Vendor Management
        </h1>
        <p className="mt-1 text-sm font-medium text-gray-500">
          Manage suppliers and contacts for your RFP distribution
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,400px]">
        {/* Vendors Table */}
        <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-gray-900">
                  Vendor Directory
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  {loading
                    ? 'Loading...'
                    : `${vendors.length} ${
                        vendors.length === 1 ? 'vendor' : 'vendors'
                      }`}
                </p>
              </div>
            </div>
          </div>

          {tableError && (
            <div className="border-b border-red-200 bg-red-50 px-6 py-3">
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
                <p className="text-sm text-red-700">{tableError}</p>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Vendor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Notes
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
                        <p className="text-sm font-medium text-gray-500">
                          Loading vendors...
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : vendors.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12">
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
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                        </div>
                        <p className="mt-4 text-sm font-semibold text-gray-900">
                          No vendors yet
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          Add your first vendor using the form
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  vendors.map((v) => (
                    <tr
                      key={v._id}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-100">
                            <svg
                              className="h-5 w-5 text-gray-600"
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
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {v.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              Added{' '}
                              {new Date(v.createdAt).toLocaleDateString(
                                'en-US',
                                {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                },
                              )}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <a
                          href={`mailto:${v.email}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 hover:text-gray-700"
                        >
                          <svg
                            className="h-4 w-4 text-gray-400"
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
                          {v.email}
                        </a>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">
                          {v.notes || (
                            <span className="text-gray-400">No notes</span>
                          )}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(v)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                          >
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
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(v._id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                          >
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
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Add/Edit Form */}
        <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="text-base font-semibold text-gray-900">
              {editingId ? 'Edit Vendor' : 'Add New Vendor'}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {editingId
                ? 'Update vendor information'
                : 'Create a new vendor contact'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-6">
            <div>
              <label
                htmlFor="vendor-name"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Vendor Name <span className="text-red-600">*</span>
              </label>
              <input
                id="vendor-name"
                type="text"
                className="block w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Acme Supplies Inc."
              />
            </div>

            <div>
              <label
                htmlFor="vendor-email"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="vendor-email"
                type="email"
                className="block w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="contact@vendor.com"
              />
            </div>

            <div>
              <label
                htmlFor="vendor-notes"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Notes <span className="text-gray-500">(optional)</span>
              </label>
              <textarea
                id="vendor-notes"
                rows={4}
                className="block w-full resize-none rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                placeholder="Preferred supplier for electronics, offers volume discounts..."
              />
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

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    {editingId ? 'Saving...' : 'Adding...'}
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
                        d={
                          editingId
                            ? 'M5 13l4 4L19 7'
                            : 'M12 4v16m8-8H4'
                        }
                      />
                    </svg>
                    {editingId ? 'Save Changes' : 'Add Vendor'}
                  </>
                )}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
