import React, { useState, useMemo } from 'react';
import { ScanLine, Plus, Search, FileText } from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 5;

export default function Imaging({ imagingOrders, setImagingOrders, patients, addToast }) {
  const [modalityFilter, setModalityFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [orderModal, setOrderModal] = useState(false);
  const [reportModal, setReportModal] = useState(null);
  const [form, setForm] = useState({
    patientName: patients[0]?.name || '',
    modality: 'Ultrasound',
    study: '',
  });
  const [error, setError] = useState('');

  const counts = useMemo(() => {
    return {
      All: imagingOrders.length + 289,
      Ultrasound: imagingOrders.filter((i) => i.modality === 'Ultrasound').length + 76,
      CT: imagingOrders.filter((i) => i.modality === 'CT').length + 55,
      MRI: imagingOrders.filter((i) => i.modality === 'MRI').length + 23,
      'X-Ray': imagingOrders.filter((i) => i.modality === 'X-Ray').length + 135,
    };
  }, [imagingOrders]);

  const filtered = useMemo(() => {
    return imagingOrders.filter((i) => {
      const matchModality = modalityFilter === 'All' || i.modality === modalityFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        i.patientName.toLowerCase().includes(q) ||
        i.uhid.toLowerCase().includes(q) ||
        i.study.toLowerCase().includes(q);
      return matchModality && matchSearch;
    });
  }, [imagingOrders, modalityFilter, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleOrder = (e) => {
    e.preventDefault();
    if (!form.study.trim()) {
      setError('Study / Region is required');
      return;
    }
    const patient = patients.find((p) => p.name === form.patientName) || patients[0];
    const newOrder = {
      id: `IMG-${Math.floor(7306 + Math.random() * 500)}`,
      patientName: patient.name,
      uhid: patient.id,
      age: patient.age,
      modality: form.modality,
      study: form.study,
      orderedOn: 'Dec 21, 2026',
      status: 'Scheduled',
      findings: '',
    };
    setImagingOrders((prev) => [newOrder, ...prev]);
    addToast(`Imaging order ${newOrder.id} created`);
    setOrderModal(false);
    setForm({ ...form, study: '' });
  };

  return (
    <div>
      <div className="page-header-card">
        <div className="page-header-left">
          <div className="page-header-icon">
            <ScanLine size={22} />
          </div>
          <div>
            <h1 className="page-title">Imaging / Radiology Orders</h1>
            <p className="page-subtitle">
              Order, track and view diagnostic imaging investigations
            </p>
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOrderModal(true)}>
          <Plus size={16} />
          Order Imaging
        </button>
      </div>

      <div className="toolbar-row">
        <div className="filter-pills">
          {['All', 'Ultrasound', 'CT', 'MRI', 'X-Ray'].map((tab) => {
            const active = modalityFilter === tab;
            let extra = '';
            if (!active && tab === 'Ultrasound') extra = 'filter-pill--mint';
            if (!active && tab === 'CT') extra = 'filter-pill--purple';
            if (!active && tab === 'MRI') extra = 'filter-pill--pink';
            if (!active && tab === 'X-Ray') extra = 'filter-pill--peach';
            return (
              <button
                key={tab}
                type="button"
                className={`filter-pill ${active ? 'filter-pill--active' : extra}`}
                onClick={() => {
                  setModalityFilter(tab);
                  setCurrentPage(1);
                }}
              >
                {tab} ({counts[tab]})
              </button>
            );
          })}
        </div>

        <div className="search-box">
          <Search size={15} color="#6b7280" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by Patient / UHID"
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
                  <th>Modality</th>
                  <th>Study / Region</th>
                  <th>Ordered On</th>
                  <th>Status</th>
                  <th>Report</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.id}</td>
                    <td>
                      <div className="patient-cell">
                        <PatientAvatar name={item.patientName} />
                        <span>{item.patientName}</span>
                      </div>
                    </td>
                    <td>{item.age} Y</td>
                    <td>
                      <span className="badge badge--blue">{item.modality}</span>
                    </td>
                    <td>{item.study}</td>
                    <td>{item.orderedOn}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td>
                      {item.status === 'Completed' ? (
                        <button
                          type="button"
                          className="btn-view"
                          onClick={() => setReportModal(item)}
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

      {/* Order Imaging Modal */}
      <Modal isOpen={orderModal} onClose={() => setOrderModal(false)} title="Order Imaging / Scan">
        <form onSubmit={handleOrder}>
          <div className="form-grid">
            <div className="form-field">
              <label>Patient</label>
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
            <div className="form-field">
              <label>Modality</label>
              <select
                value={form.modality}
                onChange={(e) => setForm({ ...form, modality: e.target.value })}
              >
                <option value="Ultrasound">Ultrasound</option>
                <option value="CT">CT</option>
                <option value="MRI">MRI</option>
                <option value="X-Ray">X-Ray</option>
              </select>
            </div>
            <div className="form-field form-field--full">
              <label>Study / Region</label>
              <input
                value={form.study}
                onChange={(e) => {
                  setForm({ ...form, study: e.target.value });
                  setError('');
                }}
                placeholder="e.g. CT KUB (Stone Evaluation)"
              />
              {error && <span className="form-error">{error}</span>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setOrderModal(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Request Scan
            </button>
          </div>
        </form>
      </Modal>

      {/* View Imaging Report Modal */}
      <Modal
        isOpen={Boolean(reportModal)}
        onClose={() => setReportModal(null)}
        title={`Radiology Report – ${reportModal?.id}`}
      >
        {reportModal && (
          <div>
            <div style={{ marginBottom: 12 }}>
              <strong>{reportModal.patientName}</strong> ({reportModal.uhid}) • {reportModal.modality}
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>
                {reportModal.study}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>
                {reportModal.findings || 'Impression: Normal study.'}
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
