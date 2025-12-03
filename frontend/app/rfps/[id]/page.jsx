'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiClient } from '@/lib/api';

export default function RfpDetailPage() {
  const params = useParams();
  const rfpId = params.id;

  const [data, setData] = useState(null); // { rfp, proposals }
  const [vendors, setVendors] = useState([]);
  const [selectedVendorIds, setSelectedVendorIds] = useState([]);
  const [sending, setSending] = useState(false);
  const [fetchingEmails, setFetchingEmails] = useState(false);
  const [recommending, setRecommending] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState('');

  async function loadRfp() {
    setError('');
    try {
      const res = await apiClient.get(`/rfps/${rfpId}`);
      setData(res);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadVendors() {
    try {
      const v = await apiClient.get('/vendors');
      setVendors(v);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    if (!rfpId) return;
    loadRfp();
    loadVendors();
  }, [rfpId]);

  async function handleSendRfp() {
    setSending(true);
    setError('');
    try {
      await apiClient.post(`/rfps/${rfpId}/send`, {
        vendorIds: selectedVendorIds,
      });
      alert('RFP emails sent');
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  async function handleFetchEmails() {
    setFetchingEmails(true);
    setError('');
    try {
      await apiClient.post('/emails/fetch-latest', {});
      await loadRfp(); // refresh proposals
    } catch (err) {
      setError(err.message);
    } finally {
      setFetchingEmails(false);
    }
  }

  async function handleRecommendation() {
    setRecommending(true);
    setError('');
    try {
      const rec = await apiClient.post(`/rfps/${rfpId}/recommendation`, {});
      setRecommendation(rec);
    } catch (err) {
      setError(err.message);
    } finally {
      setRecommending(false);
    }
  }

  if (!data) return <p>Loading...</p>;
  const { rfp, proposals } = data;

  return (
    <main style={{ padding: 24 }}>
      <h1>{rfp.title}</h1>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <section style={{ marginBottom: 24 }}>
        <h2>RFP Details</h2>
        <p>Budget: {rfp.budget ?? 'N/A'}</p>
        <p>Delivery timeline: {rfp.deliveryTimelineDays ?? 'N/A'} days</p>
        <p>Payment terms: {rfp.paymentTerms ?? 'N/A'}</p>
        <p>Warranty: {rfp.warranty ?? 'N/A'}</p>
        <h3>Items</h3>
        <ul>
          {(rfp.items || []).map((item) => (
            <li key={item._id || item.name}>
              {item.quantity} × {item.name} {item.specs && `(${item.specs})`}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: 24 }}>
        <h2>Send RFP to Vendors</h2>
        <div>
          {vendors.map((v) => (
            <label key={v._id} style={{ display: 'block' }}>
              <input
                type="checkbox"
                value={v._id}
                checked={selectedVendorIds.includes(v._id)}
                onChange={(e) => {
                  const id = e.target.value;
                  setSelectedVendorIds((prev) =>
                    prev.includes(id)
                      ? prev.filter((x) => x !== id)
                      : [...prev, id]
                  );
                }}
              />
              {v.name} ({v.email})
            </label>
          ))}
        </div>
        <button
          disabled={sending || selectedVendorIds.length === 0}
          onClick={handleSendRfp}
        >
          {sending ? 'Sending...' : 'Send RFP'}
        </button>
      </section>

      <section style={{ marginBottom: 24 }}>
        <h2>Proposals</h2>
        <button disabled={fetchingEmails} onClick={handleFetchEmails}>
          {fetchingEmails ? 'Fetching emails...' : 'Fetch latest emails'}
        </button>

        {proposals.length === 0 ? (
          <p>No proposals yet.</p>
        ) : (
          <table border="1" cellPadding="6" style={{ marginTop: 12 }}>
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Total Price</th>
                <th>Currency</th>
                <th>Delivery Days</th>
                <th>Payment Terms</th>
                <th>Warranty</th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((p) => (
                <tr key={p._id}>
                  <td>{p.vendorId?.name || 'Unknown'}</td>
                  <td>{p.totalPrice ?? '-'}</td>
                  <td>{p.currency ?? '-'}</td>
                  <td>{p.deliveryDays ?? '-'}</td>
                  <td>{p.paymentTerms ?? '-'}</td>
                  <td>{p.warranty ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2>AI Recommendation</h2>
        <button disabled={recommending} onClick={handleRecommendation}>
          {recommending ? 'Thinking...' : 'Ask AI for recommendation'}
        </button>

        {recommendation && (
          <div style={{ marginTop: 12 }}>
            <h3>Summary</h3>
            <p>{recommendation.summary}</p>
            <h4>Reasoning</h4>
            <p>{recommendation.reasoning}</p>
            <h4>Scores</h4>
            <ul>
              {recommendation.scores.map((s) => (
                <li key={s.vendorId}>
                  {s.vendorName}: {s.score} — {s.notes}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
