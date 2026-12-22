import React, { useState, useMemo } from 'react';
import {
  FlaskConical,
  Plus,
  Search,
  Hourglass,
  CheckCircle2,
  Loader,
  FileText,
} from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 5;

export default function LabTests({ labTests, setLabTests, patients, addToast }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [orderModal, setOrderModal] = useState(false);
  const [reportModal, setReportModal] = useState(null);
  const [form, setForm] = useState({
    patientName: patients[0]?.name || '',
    testName: '',
  });
  const [error, setError] = useState('');

  const counts = useMemo(() => {
    return {
      All: labTests.length + 335,
      Ordered: labTests.filter((t) => t.status === 'Ordered').length + 17,
      Pending: labTests.filter((t) => t.status === 'Pending').length + 110,
      Completed: labTests.filter((t) => t.status === 'Completed').length + 208,
    };
  }, [labTests]);

  const filtered = useMemo(() => {
    return labTests.filter((t) => {
      const matchStatus = statusFilter === 'All' || t.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        t.patientName.toLowerCase().includes(q) ||
        t.uhid.toLowerCase().includes(q) ||
        t.testName.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [labTests, statusFilter, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleOrder = (e) => {
    e.preventDefault();
    if (!form.testName.trim()) {
      setError('Please enter a test or investigation name');
      return;
    }
    const patient = patients.find((p) => p.name === form.patientName) || patients[0];
    const newTest = {
      id: `LT-06${Math.floor(326 + Math.random() * 600)}`,
      patientName: patient.name,
      uhid: patient.id,
      age: patient.age,
      testName: form.testName,
      orderedOn: 'Dec 21, 2026',
      status: 'Ordered',
      reportSummary: '',
    };
    setLabTests((prev) => [newTest, ...prev]);
    addToast(`Lab test ordered for ${patient.name}`);
    setOrderModal(false);
    setForm({ ...form, testName: '' });
  };

  return (
    <div>
      <div className="page-header-card">
        <div className="page-header-left">
          <div className="page-header-icon">
            <FlaskConical size={22} />
          </div>
          <div>
            <h1 className="page-title">Lab Tests</h1>
            <p className="page-subtitle">Order, track and view laboratory investigations</p>
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOrderModal(true)}>
          <Plus size={16} />
          Order Test
        </button>
      </div>

      {/* 4 Summary Cards */}
      <div className="lab-summary-grid">
        <div className="lab-summary-card">
          <div className="kpi-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
            <FlaskConical size={20} />
          </div>
          <div>
            <div className="kpi-label">All Tests</div>
            <div className="kpi-value">{counts.All}</div>
          </div>
        </div>
        <div className="lab-summary-card">
          <div className="kpi-icon" style={{ background: '#dcfce7', color: '#059669' }}>
            <Hourglass size={20} />
          </div>
          <div>
            <div className="kpi-label">Ordered</div>
            <div className="kpi-value">{counts.Ordered}</div>
          </div>
        </div>
        <div className="lab-summary-card">
          <div className="kpi-icon" style={{ background: '#ffedd5', color: '#d97706' }}>
            <Loader size={20} />
          </div>
          <div>
            <div className="kpi-label">Pending</div>
            <div className="kpi-value">{counts.Pending}</div>
          </div>
        </div>
        <div className="lab-summary-card">
          <div className="kpi-icon" style={{ background: '#f3e8ff', color: '#7e22ce' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="kpi-label">Completed</div>
            <div className="kpi-value">{counts.Completed}</div>
          </div>
        </div>
      </div>

      {/* Filter Pills + Search */}
      <div className="toolbar-row">
        <div className="filter-pills">
          {['All', 'Ordered', 'Pending', 'Completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-pill ${statusFilter === tab ? 'filter-pill--active' : ''}`}
              onClick={() => {
                setStatusFilter(tab);
                setCurrentPage(1);
              }}
            >
              {tab} ({counts[tab]})
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={15} color="#6b7280" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by Patient / UHID / Test"
          />
        </div>
      </div>

      <div className="table-card">
        {paginated.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Patient Name</th>
                  <th>Age</th>
                  <th>Test / Investigation</th>
                  <th>Ordered On</th>
                  <th>Status</th>
                  <th>Report</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((t) => (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 600 }}>{t.id}</td>
                    <td>
                      <div className="patient-cell">
                        <PatientAvatar name={t.patientName} />
                        <span>{t.patientName}</span>
                      </div>
                    </td>
                    <td>{t.age} Y</td>
                    <td>{t.testName}</td>
                    <td>{t.orderedOn}</td>
                    <td>
                      <StatusBadge status={t.status} />
                    </td>
                    <td>
                      {t.status === 'Completed' ? (
                        <button
                          type="button"
                          className="btn-view"
                          onClick={() => setReportModal(t)}
                        >
                          <FileText size={13} /> View
                        </button>
                      ) : (
                        <span style={{ color: '#9ca3af' }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filtered.length}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Order Test Modal */}
      <Modal isOpen={orderModal} onClose={() => setOrderModal(false)} title="Order Lab Test">
        <form onSubmit={handleOrder}>
          <div className="form-grid">
            <div className="form-field form-field--full">
              <label>Select Patient</label>
              <select
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.id})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field form-field--full">
              <label>Test / Investigation</label>
              <input
                value={form.testName}
                onChange={(e) => {
                  setForm({ ...form, testName: e.target.value });
                  setError('');
                }}
                placeholder="e.g. Urine Routine & Culture, PSA, Serum Creatinine"
              />
              {error && <span className="form-error">{error}</span>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setOrderModal(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Submit Order
            </button>
          </div>
        </form>
      </Modal>

      {/* View Report Modal */}
      <Modal
        isOpen={Boolean(reportModal)}
        onClose={() => setReportModal(null)}
        title={`Lab Report – ${reportModal?.id}`}
      >
        {reportModal && (
          <div>
            <div style={{ marginBottom: 12 }}>
              <strong>{reportModal.patientName}</strong> ({reportModal.uhid}) • {reportModal.age} Y
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>
                {reportModal.testName}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>
                {reportModal.reportSummary || 'Report verified by Central Lab.'}
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-primary" onClick={() => setReportModal(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
