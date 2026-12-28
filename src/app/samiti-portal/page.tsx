'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Download, Lock, LogOut, RefreshCw, Search, Trash2, Users } from 'lucide-react';
import type { BookingRecord, PaymentStatus } from '@/lib/bookings';

export default function SamitiPortalPage() {
  const [accessKey, setAccessKey] = useState('');
  const [authed, setAuthed] = useState(false);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [natFilter, setNatFilter] = useState<'all' | 'indian' | 'foreigner'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchBookings = async (overrideKey?: string) => {
    const key = (overrideKey ?? accessKey).trim();
    if (!key) {
      setError('Please enter your Samiti access key.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        headers: { 'x-admin-pin': key },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Access denied');
      setBookings(data.bookings || []);
      setAuthed(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load bookings');
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (id: string, status: PaymentStatus) => {
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-pin': accessKey },
      body: JSON.stringify({ paymentStatus: status }),
    });
    if (res.ok) {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, paymentStatus: status } : b)));
    }
  };

  const removeRow = async (id: string) => {
    if (!confirm('Delete this booking entry?')) return;
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-pin': accessKey },
    });
    if (res.ok) setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const filtered = bookings.filter((b) => {
    const matchNat = natFilter === 'all' || b.nationalityType === natFilter;
    const q = search.toLowerCase();
    const matchQ =
      !q ||
      b.bookingCode.toLowerCase().includes(q) ||
      b.primaryName.toLowerCase().includes(q) ||
      b.phone.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q);
    return matchNat && matchQ;
  });

  const exportCsv = () => {
    const header = [
      'BookingCode', 'Date', 'Nationality', 'PrimaryName', 'Phone', 'Email', 'City', 'Country',
      'Pilgrims', 'RoomPref', 'IdMode', 'AdvanceINR', 'BalanceINR', 'TotalINR', 'Status', 'PaymentRef',
    ];
    const lines = filtered.map((b) =>
      [
        b.bookingCode, b.createdAt, b.nationalityType, `"${b.primaryName}"`, b.phone, b.email,
        `"${b.city}"`, `"${b.country}"`, b.travellerCount, b.roomPref, b.idMode,
        b.advanceAmountInr, b.balanceAmountInr, b.totalAmountInr, b.paymentStatus, b.paymentRef,
      ].join(',')
    );
    const blob = new Blob([[header.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'braj-84-kos-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalPilgrims = bookings.filter((b) => b.paymentStatus !== 'cancelled').reduce((s, b) => s + b.travellerCount, 0);
  const totalAdvance = bookings.filter((b) => b.paymentStatus !== 'cancelled').reduce((s, b) => s + b.advanceAmountInr, 0);
  const foreignCount = bookings.filter((b) => b.nationalityType === 'foreigner').reduce((s, b) => s + b.travellerCount, 0);

  if (!authed) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchBookings();
          }}
          className="patrika-card rounded-2xl p-8 text-center space-y-5"
        >
          <div className="w-12 h-12 mx-auto rounded-full bg-sindoor-800 text-parchment-50 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-brass-700 font-semibold mb-1">
              Private Access
            </div>
            <h1 className="font-serif text-3xl font-bold text-sindoor-800">Samiti Management Portal</h1>
            <p className="text-xs text-ink-800/70 mt-1">
              Authorized coordinators only. Enter your access key to view yatra bookings.
            </p>
          </div>
          <input
            type="password"
            value={accessKey}
            onChange={(e) => setAccessKey(e.target.value)}
            className="w-full text-center tracking-wider rounded-lg border border-brass-500/60 bg-parchment-50 px-4 py-2.5 text-base font-mono focus:outline-none focus:border-sindoor-800"
            placeholder="Enter Access Key"
            autoComplete="current-password"
          />
          {error && <div className="text-xs text-sindoor-800 font-medium bg-sindoor-800/10 rounded-lg px-3 py-2">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-sindoor-800 text-parchment-50 font-semibold hover:bg-sindoor-700 transition"
          >
            {loading ? 'Verifying...' : 'Sign In to Portal'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-brass-700 font-semibold">Samiti Private Portal</div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-sindoor-800">Yatra Booking Entries</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={() => fetchBookings()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brass-500 text-sm font-medium text-sindoor-800 hover:bg-parchment-200">
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
          <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-peacock-700 text-parchment-50 text-sm font-semibold hover:bg-peacock-800">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthed(false);
              setAccessKey('');
              setBookings([]);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-sindoor-800/40 text-sm font-medium text-sindoor-800 hover:bg-sindoor-800/10"
          >
            <LogOut className="w-4 h-4" /> Lock
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Bookings', value: bookings.length },
          { label: 'Active Pilgrims', value: totalPilgrims },
          { label: 'Advance Recorded', value: `₹${totalAdvance.toLocaleString('en-IN')}` },
          { label: 'Foreign / NRI Pilgrims', value: foreignCount },
        ].map((kpi) => (
          <div key={kpi.label} className="patrika-card rounded-xl p-5">
            <div className="text-xs text-brass-700 font-semibold uppercase tracking-wider">{kpi.label}</div>
            <div className="font-serif text-3xl font-bold text-sindoor-800 mt-1">{kpi.value}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-brass-700" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by code, name, phone, city..."
            className="w-full rounded-full border border-brass-500/50 bg-parchment-50 pl-9 pr-4 py-2 text-sm"
          />
        </div>
        {(['all', 'indian', 'foreigner'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setNatFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize border transition ${
              natFilter === f ? 'bg-sindoor-800 text-parchment-50 border-sindoor-800' : 'bg-parchment-50 text-ink-800 border-brass-500/45'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="patrika-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-sindoor-800 text-parchment-50 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Primary Pilgrim</th>
                <th className="px-4 py-3">Nationality / ID</th>
                <th className="px-4 py-3">Pilgrims</th>
                <th className="px-4 py-3">Advance / Balance</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brass-500/25">
              {filtered.map((b) => {
                const isOpen = expandedId === b.id;
                return (
                  <>
                    <tr key={b.id} className="hover:bg-parchment-200/40 align-top">
                      <td className="px-4 py-3 font-mono font-bold text-sindoor-800 whitespace-nowrap">
                        {b.bookingCode}
                        <div className="text-[10px] font-sans font-normal text-ink-800/60">
                          {new Date(b.createdAt).toLocaleDateString('en-IN')}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-ink-900">{b.primaryName}</div>
                        <div className="text-xs text-ink-800/75">{b.phone} • {b.city}</div>
                        {b.notes && <div className="text-[11px] italic text-peacock-700 mt-0.5">{b.notes}</div>}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <span className={`inline-block px-2 py-0.5 rounded-full font-semibold capitalize ${b.nationalityType === 'foreigner' ? 'bg-peacock-700/15 text-peacock-700' : 'bg-brass-500/20 text-brass-700'}`}>
                          {b.nationalityType} ({b.country})
                        </span>
                        <div className="text-ink-800/70 mt-1">{b.idMode === 'at_reporting' ? 'Show ID at Reporting' : 'Masked Ref Provided'}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 font-bold text-ink-900">
                          <Users className="w-3.5 h-3.5 text-brass-600" /> {b.travellerCount}
                        </div>
                        <div className="text-[11px] text-ink-800/65 capitalize">{b.roomPref.replace('_', ' ')}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs">
                        <div className="font-bold text-peepal-700">₹{b.advanceAmountInr.toLocaleString('en-IN')}</div>
                        <div className="text-ink-800/70">Bal: ₹{b.balanceAmountInr.toLocaleString('en-IN')}</div>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={b.paymentStatus}
                          onChange={(e) => changeStatus(b.id, e.target.value as PaymentStatus)}
                          className="rounded-lg border border-brass-500/50 bg-parchment-50 px-2.5 py-1 text-xs font-semibold"
                        >
                          <option value="confirmed_demo">Confirmed (Demo)</option>
                          <option value="confirmed">Confirmed (Paid)</option>
                          <option value="pending_payment">Pending</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? null : b.id)}
                          className="p-1.5 text-peacock-700 hover:bg-peacock-700/10 rounded mr-1"
                          aria-label="Toggle traveller details"
                        >
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        <button type="button" onClick={() => removeRow(b.id)} className="p-1.5 text-sindoor-700 hover:bg-sindoor-800/10 rounded" aria-label="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                    {isOpen && (
                      <tr key={`${b.id}-details`} className="bg-parchment-100/80">
                        <td colSpan={7} className="px-6 py-4 text-xs space-y-2">
                          <div className="font-semibold text-sindoor-800">
                            Email: {b.email} • Emergency: {b.emergencyContact || '—'} • Payment Ref: {b.paymentRef}
                          </div>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                            {b.travellers.map((tr, i) => (
                              <div key={i} className="rounded-lg bg-parchment-50 border border-brass-500/35 p-2.5">
                                <div className="font-bold text-ink-900">#{i + 1} {tr.fullName}</div>
                                <div className="text-ink-800/75">Age: {tr.age} • {tr.gender}</div>
                                {tr.idType && <div>ID: {tr.idType} {tr.idReferenceMasked ? `(${tr.idReferenceMasked})` : ''}</div>}
                                {tr.visaStatus && <div className="text-peacock-700">Visa: {tr.visaStatus}</div>}
                                {tr.specialNeed && <div className="italic text-sindoor-700">Note: {tr.specialNeed}</div>}
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-ink-800/60">
                    No booking entries match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
