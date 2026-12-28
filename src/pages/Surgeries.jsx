import React, { useState, useMemo } from 'react';
import { Scissors, Plus, Search, FileText } from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 5;

export default function Surgeries({ surgeries, setSurgeries, patients, addToast }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [scheduleModal, setScheduleModal] = useState(false);
  const [detailModal, setDetailModal] = useState(null);
  const [form, setForm] = useState({
    patientName: patients[0]?.name || '',
    procedure: '',
    otRoom: 'OT 01',
    time: '03:00 PM',
    date: 'Dec 22, 2026',
    surgeon: 'Dr. Vikram Rao',
    preOpNotes: '',
  });
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    return surgeries.filter((s) => {
      const matchStatus = statusFilter === 'All' || s.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        s.patientName.toLowerCase().includes(q) ||
        s.procedure.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [surgeries, statusFilter, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!form.procedure.trim()) {
      setError('Procedure name is required');
      return;
    }
    const patient = patients.find((p) => p.name === form.patientName) || patients[0];
    const newSurg = {
      id: `SURG-${Math.floor(405 + Math.random() * 500)}`,
      patientName: patient.name,
      uhid: patient.id,
      age: patient.age,
      procedure: form.procedure,
      otRoom: form.otRoom,
      time: form.time,
      date: form.date,
      surgeon: form.surgeon,
      status: 'Scheduled',
      preOpNotes: form.preOpNotes || 'PAC fitness pending.',
      postOpNotes: 'Pending procedure.',
    };
    setSurgeries((prev) => [newSurg, ...prev]);
    addToast(`Surgery ${newSurg.procedure} scheduled`);
    setScheduleModal(false);
    setForm({ ...form, procedure: '', preOpNotes: '' });
  };

  const updateSurgeryStatus = (id, status) => {
    setSurgeries((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    setDetailModal((prev) => (prev ? { ...prev, status } : null));
    addToast(`Surgery status updated to ${status}`);
  };

  return (
    <div>
      <div className="page-header-card">
        <div className="page-header-left">
          <div className="page-header-icon">
            <Scissors size={22} />
          </div>
          <div>
            <h1 className="page-title">Surgeries</h1>
            <p className="page-subtitle">
              Schedule urological procedures and manage pre-op &amp; post-op records
            </p>
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={() => setScheduleModal(true)}>
          <Plus size={16} />
          Schedule Surgery
        </button>
      </div>

      <div className="toolbar-row">
        <div className="filter-pills">
          {['All', 'Scheduled', 'In Progress', 'Pre-Op', 'Completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-pill ${statusFilter === tab ? 'filter-pill--active' : ''}`}
              onClick={() => {
                setStatusFilter(tab);
                setCurrentPage(1);
              }}
            >
              {tab}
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
            placeholder="Search by Patient / Procedure"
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
                  <th>Surgery ID</th>
                  <th>Patient</th>
                  <th>Age</th>
                  <th>Procedure</th>
                  <th>OT &amp; Time</th>
                  <th>Surgeon</th>
                  <th>Status</th>
                  <th>Records</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600 }}>{s.id}</td>
                    <td>
                      <div className="patient-cell">
                        <PatientAvatar name={s.patientName} />
                        <span>{s.patientName}</span>
                      </div>
                    </td>
                    <td>{s.age} Y</td>
                    <td style={{ fontWeight: 600 }}>{s.procedure}</td>
                    <td>
                      {s.otRoom} • {s.time}
                    </td>
                    <td>{s.surgeon}</td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-view"
                        onClick={() => setDetailModal(s)}
                      >
                        <FileText size={13} /> Details
                      </button>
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

      {/* Schedule Surgery Modal */}
      <Modal
        isOpen={scheduleModal}
        onClose={() => setScheduleModal(false)}
        title="Schedule Surgery"
      >
        <form onSubmit={handleSchedule}>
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
              <label>OT Room</label>
              <select
                value={form.otRoom}
                onChange={(e) => setForm({ ...form, otRoom: e.target.value })}
              >
                <option value="OT 01">OT 01</option>
                <option value="OT 02">OT 02</option>
                <option value="OT 03">OT 03</option>
              </select>
            </div>
            <div className="form-field">
              <label>Date</label>
              <input
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Time</label>
              <input
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </div>
            <div className="form-field form-field--full">
              <label>Procedure</label>
              <input
                value={form.procedure}
                onChange={(e) => {
                  setForm({ ...form, procedure: e.target.value });
                  setError('');
                }}
                placeholder="e.g. TURP, URS, PCNL, Cystoscopy"
              />
              {error && <span className="form-error">{error}</span>}
            </div>
            <div className="form-field form-field--full">
              <label>Pre-Operative Notes</label>
              <textarea
                rows={2}
                value={form.preOpNotes}
                onChange={(e) => setForm({ ...form, preOpNotes: e.target.value })}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setScheduleModal(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Schedule Surgery
            </button>
          </div>
        </form>
      </Modal>

      {/* Surgical Details Modal */}
      <Modal
        isOpen={Boolean(detailModal)}
        onClose={() => setDetailModal(null)}
        title={`Surgical Record – ${detailModal?.id}`}
      >
        {detailModal && (
          <div>
            <div style={{ marginBottom: 12 }}>
              <strong>{detailModal.procedure}</strong> • {detailModal.patientName} ({detailModal.uhid})
            </div>
            <div className="form-grid" style={{ background: '#f8fafc', padding: 12, borderRadius: 12 }}>
              <div>
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>OT &amp; Schedule</div>
                <strong>{detailModal.otRoom} • {detailModal.date} {detailModal.time}</strong>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Status</div>
                <StatusBadge status={detailModal.status} />
              </div>
              <div className="form-field--full">
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Pre-Operative Record</div>
                <div>{detailModal.preOpNotes}</div>
              </div>
              <div className="form-field--full">
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Post-Operative Record</div>
                <div>{detailModal.postOpNotes}</div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn-mint"
                onClick={() => updateSurgeryStatus(detailModal.id, 'Completed')}
              >
                Mark Completed
              </button>
              <button type="button" className="btn-ghost" onClick={() => setDetailModal(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
