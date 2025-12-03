'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({ name: '', email: '', notes: '' });
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [tableError, setTableError] = useState('');

  async function loadVendors() {
    setLoading(true);
    setTableError('');
    try {
      const data = await apiClient.get('/vendors');
      setVendors(data);
    } catch (err) {
      setTableError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVendors();
  }, []);

  function resetForm() {
    setForm({ name: '', email: '', notes: '' });
    setEditingId(null);
    setError('');
  }

  async function handleSubmit(e) {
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
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(vendor) {
    setEditingId(vendor._id);
    setForm({
      name: vendor.name,
      email: vendor.email,
      notes: vendor.notes || '',
    });
    setError('');
  }

  async function handleDelete(id) {
    const ok = window.confirm('Remove this vendor?');
    if (!ok) return;

    try {
      await apiClient.del(`/vendors/${id}`);
      setVendors((prev) => prev.filter((v) => v._id !== id));
    } catch (err) {
      setTableError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Vendors</h1>
          <p className="text-sm text-slate-500">
            Manage the suppliers you can send RFPs to.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1.2fr]">
        {/* Table card */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Vendor directory
              </h2>
              <p className="text-xs text-slate-500">
                {loading
                  ? 'Loading vendors…'
                  : `${vendors.length} vendor${vendors.length !== 1 ? 's' : ''}`}
              </p>
            </div>
          </div>

          {tableError && (
            <div className="border-b border-red-100 bg-red-50 px-5 py-3 text-xs text-red-600">
              Error: {tableError}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                    Name
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                    Email
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                    Notes
                  </th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vendors.length === 0 && !loading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-6 text-center text-sm text-slate-500"
                    >
                      No vendors yet. Add your first vendor on the right.
                    </td>
                  </tr>
                ) : (
                  vendors.map((v) => (
                    <tr key={v._id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3 align-top">
                        <div className="font-medium text-slate-900">
                          {v.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          Created {new Date(v.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-5 py-3 align-top">
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                          {v.email}
                        </span>
                      </td>
                      <td className="px-5 py-3 align-top text-xs text-slate-600">
                        {v.notes || (
                          <span className="text-slate-400">No notes</span>
                        )}
                      </td>
                      <td className="px-3 py-3 align-top">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(v)}
                            className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-700 hover:bg-slate-50"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(v._id)}
                            className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-600 hover:bg-red-100"
                          >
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

        {/* Form card */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              {editingId ? 'Edit vendor' : 'Add vendor'}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Vendors will be available when you send RFPs from the RFP page.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 px-5 py-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Vendor name
              </label>
              <input
                className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Acme Supplies"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="sales@vendor.com"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Notes (optional)
              </label>
              <textarea
                rows={3}
                className="block w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                placeholder="Preferred for laptops, offers extended warranty…"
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
                disabled={submitting}
                className="inline-flex items-center rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
              >
                {submitting
                  ? editingId
                    ? 'Saving…'
                    : 'Adding…'
                  : editingId
                  ? 'Save changes'
                  : 'Add vendor'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-slate-500 hover:text-slate-700"
                >
                  Cancel edit
                </button>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
