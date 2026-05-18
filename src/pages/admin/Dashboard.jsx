import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_API_URL || '';
const STATUS_OPTIONS = ['New', 'Contacted', 'Enrolled', 'Closed'];
const PAGE_SIZE = 10;

const formatDate = (value) => {
  if (!value) {
    return '-';
  }

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
};

const escapeCsv = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    pages: 1,
  });
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    course: '',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [page, setPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const statusSummary = useMemo(() => {
    return STATUS_OPTIONS.reduce((summary, status) => {
      summary[status] = leads.filter((lead) => lead.status === status).length;
      return summary;
    }, {});
  }, [leads]);

  const buildQueryString = useCallback(
    (requestedPage = page) => {
      const params = new URLSearchParams({
        page: String(requestedPage),
        limit: String(PAGE_SIZE),
      });

      if (appliedFilters.search) {
        params.set('search', appliedFilters.search);
      }

      if (appliedFilters.status) {
        params.set('status', appliedFilters.status);
      }

      if (appliedFilters.course) {
        params.set('course', appliedFilters.course);
      }

      return params.toString();
    },
    [appliedFilters, page]
  );

  const redirectToLogin = () => {
    window.location.replace('/admin/login');
  };

  const fetchLeads = useCallback(
    async (requestedPage = page, refreshOnly = false) => {
      if (refreshOnly) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      setError('');

      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/leads?${buildQueryString(requestedPage)}`, {
          credentials: 'include',
        });

        if (response.status === 401) {
          redirectToLogin();
          return;
        }

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load leads.');
        }

        setLeads(result.data.leads || []);
        setPagination(result.data.pagination || {
          page: requestedPage,
          limit: PAGE_SIZE,
          total: 0,
          pages: 1,
        });
      } catch (loadError) {
        setError(loadError.message || 'Unable to load leads.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [buildQueryString, page]
  );

  useEffect(() => {
    fetchLeads(page);
  }, [fetchLeads, page]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const applyFilters = (event) => {
    event.preventDefault();
    setPage(1);
    setAppliedFilters(filters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      search: '',
      status: '',
      course: '',
    };
    setFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
    setPage(1);
  };

  const viewLead = async (leadId) => {
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/leads/${leadId}`, {
        credentials: 'include',
      });

      if (response.status === 401) {
        redirectToLogin();
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to open lead.');
      }

      setSelectedLead(result.data.lead);
    } catch (viewError) {
      setError(viewError.message || 'Unable to open lead.');
    }
  };

  const updateStatus = async (leadId, status) => {
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/status/${leadId}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.status === 401) {
        redirectToLogin();
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to update status.');
      }

      const updatedLead = result.data.lead;
      setLeads((current) => current.map((lead) => (lead._id === updatedLead._id ? updatedLead : lead)));
      setSelectedLead((current) => (current && current._id === updatedLead._id ? updatedLead : current));
    } catch (statusError) {
      setError(statusError.message || 'Unable to update status.');
    }
  };

  const deleteLead = async (leadId) => {
    const shouldDelete = window.confirm('Delete this lead permanently?');

    if (!shouldDelete) {
      return;
    }

    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/leads/${leadId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.status === 401) {
        redirectToLogin();
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete lead.');
      }

      setSelectedLead(null);

      if (leads.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        fetchLeads(page, true);
      }
    } catch (deleteError) {
      setError(deleteError.message || 'Unable to delete lead.');
    }
  };

  const exportCsv = () => {
    const headers = ['Name', 'Email', 'Phone', 'City', 'Course', 'Date', 'Status'];
    const rows = leads.map((lead) => [
      lead.name,
      lead.email,
      lead.phone,
      lead.city,
      lead.course,
      formatDate(lead.createdAt),
      lead.status,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cnes-leads-page-${pagination.page}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-[#07111F] text-white">
      <header className="border-b border-white/10 bg-[#07111F]/95">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-light/80">CNES Admin</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Lead Dashboard</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => fetchLeads(page, true)}
              className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white transition hover:border-primary/50 hover:bg-white/5"
            >
              {isRefreshing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={!leads.length}
              className="flex h-10 items-center gap-2 rounded-lg bg-gold-gradient px-4 text-sm font-bold text-background transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-white/10 bg-[#0A1325] p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-text-muted">Total</p>
            <p className="mt-2 text-2xl font-semibold text-white">{pagination.total}</p>
          </div>
          {STATUS_OPTIONS.slice(0, 3).map((status) => (
            <div key={status} className="rounded-lg border border-white/10 bg-[#0A1325] p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-text-muted">{status}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{statusSummary[status] || 0}</p>
            </div>
          ))}
        </section>

        <form onSubmit={applyFilters} className="mb-5 grid gap-3 rounded-lg border border-white/10 bg-[#0A1325] p-4 lg:grid-cols-[minmax(220px,1fr)_190px_minmax(180px,260px)_auto_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              className="h-11 w-full rounded-lg border border-white/10 bg-[#07111F] pl-10 pr-3 text-sm text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Search leads"
            />
          </div>
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="h-11 rounded-lg border border-white/10 bg-[#07111F] px-3 text-sm text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <input
            name="course"
            value={filters.course}
            onChange={handleFilterChange}
            className="h-11 rounded-lg border border-white/10 bg-[#07111F] px-3 text-sm text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Course filter"
          />
          <button
            type="submit"
            className="h-11 rounded-lg bg-gold-gradient px-5 text-sm font-bold text-background transition hover:-translate-y-0.5"
          >
            Filter
          </button>
          <button
            type="button"
            onClick={clearFilters}
            className="h-11 rounded-lg border border-white/10 px-5 text-sm font-semibold text-white transition hover:border-primary/50 hover:bg-white/5"
          >
            Clear
          </button>
        </form>

        {error ? (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        ) : null}

        <section className="overflow-hidden rounded-lg border border-white/10 bg-[#0A1325]">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-[#08101C] text-xs uppercase tracking-[0.12em] text-text-muted">
                <tr>
                  <th className="px-4 py-4 font-semibold">Name</th>
                  <th className="px-4 py-4 font-semibold">Email</th>
                  <th className="px-4 py-4 font-semibold">Phone</th>
                  <th className="px-4 py-4 font-semibold">City</th>
                  <th className="px-4 py-4 font-semibold">Course</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {isLoading ? (
                  <tr>
                    <td colSpan="8" className="px-4 py-12 text-center text-text-muted">
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        Loading leads
                      </span>
                    </td>
                  </tr>
                ) : leads.length ? (
                  leads.map((lead) => (
                    <tr key={lead._id} className="transition hover:bg-white/[0.03]">
                      <td className="px-4 py-4 font-semibold text-white">{lead.name}</td>
                      <td className="px-4 py-4 text-text-muted">{lead.email}</td>
                      <td className="px-4 py-4 text-text-muted">{lead.phone}</td>
                      <td className="px-4 py-4 text-text-muted">{lead.city}</td>
                      <td className="px-4 py-4 text-text-muted">{lead.course}</td>
                      <td className="px-4 py-4 text-text-muted">{formatDate(lead.createdAt)}</td>
                      <td className="px-4 py-4">
                        <select
                          value={lead.status}
                          onChange={(event) => updateStatus(lead._id, event.target.value)}
                          className="h-9 rounded-lg border border-primary/20 bg-[#07111F] px-3 text-sm text-primary-light outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => viewLead(lead._id)}
                            title="View lead"
                            aria-label="View lead"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-primary/50 hover:bg-white/5"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteLead(lead._id)}
                            title="Delete lead"
                            aria-label="Delete lead"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/25 text-red-200 transition hover:bg-red-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="px-4 py-12 text-center text-text-muted">
                      No leads found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-text-muted">
              Page {pagination.page} of {pagination.pages} - {pagination.total} leads
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(current - 1, 1))}
                disabled={pagination.page <= 1}
                className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white transition hover:border-primary/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(current + 1, pagination.pages))}
                disabled={pagination.page >= pagination.pages}
                className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white transition hover:border-primary/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {selectedLead ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
          <section className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-primary/20 bg-[#0A1325] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-primary-light/80">Lead Details</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">{selectedLead.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                title="Close details"
                aria-label="Close details"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-primary/50 hover:bg-white/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {[
                ['Email', selectedLead.email],
                ['Phone', selectedLead.phone],
                ['City', selectedLead.city],
                ['Experience', selectedLead.experience],
                ['Course', selectedLead.course],
                ['Date', formatDate(selectedLead.createdAt)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-[#07111F] p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-text-muted">{label}</p>
                  <p className="mt-2 break-words text-sm text-white">{value || '-'}</p>
                </div>
              ))}
              <div className="rounded-lg border border-white/10 bg-[#07111F] p-4 sm:col-span-2">
                <p className="text-xs uppercase tracking-[0.14em] text-text-muted">Message</p>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-white">
                  {selectedLead.message || 'No message provided'}
                </p>
              </div>
              <div className="rounded-lg border border-primary/20 bg-primary/10 p-4 sm:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-primary-light">Status</label>
                <select
                  value={selectedLead.status}
                  onChange={(event) => updateStatus(selectedLead._id, event.target.value)}
                  className="h-11 w-full rounded-lg border border-primary/25 bg-[#07111F] px-3 text-sm text-primary-light outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
};

export default Dashboard;
