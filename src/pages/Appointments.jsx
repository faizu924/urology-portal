import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Stethoscope,
  X,
} from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';

function getPriorityStyle(priority = 'Medium') {
  if (priority === 'High') return { bg: '#fee2e2', color: '#dc2626' };
  if (priority === 'Low') return { bg: '#dcfce7', color: '#15803d' };
  return { bg: '#fef3c7', color: '#d97706' };
}

export default function Appointments({
  appointments,
  setAppointments,
  patients,
  addToast,
}) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(appointments[0]?.id || null);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    patientName: patients[0]?.name || '',
    age: patients[0]?.age || '',
    uhid: patients[0]?.id || '',
    time: '12:30 PM',
    date: '2026-12-21',
    type: 'Consultation',
    reason: '',
    doctor: 'Dr. Vikram Rao',
    priority: 'Medium',
  });
  const [errors, setErrors] = useState({});

  const enrichedAppointments = useMemo(() => {
    return appointments.map((apt, idx) => ({
      ...apt,
      gender: apt.gender || (apt.patientName === 'Priya Kumar' ? 'Female' : 'Male'),
      priority: apt.priority || (idx === 1 ? 'High' : idx === 0 ? 'Medium' : 'Low'),
    }));
  }, [appointments]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return enrichedAppointments.filter((a) => {
      const matchStatus = statusFilter === 'All' || a.status === statusFilter;
      const matchSearch =
        !q ||
        a.patientName.toLowerCase().includes(q) ||
        a.uhid.toLowerCase().includes(q) ||
        a.reason.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [enrichedAppointments, search, statusFilter]);

  const goToEmr = (apt) => {
    navigate(`/emr/${apt.uhid}`, {
      state: { appointment: apt, patientId: apt.uhid, appointmentId: apt.id },
    });
  };

  const updateStatus = (e, apt, newStatus, openEmr = false) => {
    e.stopPropagation();
    setAppointments((prev) =>
      prev.map((a) => (a.id === apt.id ? { ...a, status: newStatus } : a))
    );
    addToast(`${apt.patientName} marked as ${newStatus}`);
    if (openEmr) {
      goToEmr({ ...apt, status: newStatus });
    }
  };

  const handleBook = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.patientName.trim()) errs.patientName = 'Patient name is required';
    if (!form.reason.trim()) errs.reason = 'Consultation reason is required';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    const newApt = {
      ...form,
      id: `APT-${Math.floor(100 + Math.random() * 900)}`,
      age: Number(form.age) || 42,
      status: 'Scheduled',
    };
    setAppointments((prev) => [newApt, ...prev]);
    setSelectedId(newApt.id);
    addToast('New appointment booked');
    setModalOpen(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header-card">
        <div className="page-header-left">
          <div className="page-header-icon">
            <CalendarDays size={22} />
          </div>
          <div>
            <h1 className="page-title">Appointments</h1>
            <p className="page-subtitle">
              Select a patient from the queue or click any appointment card to open their EMR
            </p>
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          New Appointment
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="toolbar-row">
        <div className="search-box" style={{ flex: 1, maxWidth: 420 }}>
          <Search size={15} color="#64748b" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by patient name, UHID or consultation reason"
          />
        </div>

        <select
          className="select-pill"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by appointment status"
        >
          <option value="All">All Statuses</option>
          <option value="Consultation">Consultation</option>
          <option value="In Progress">In Progress</option>
          <option value="In Consultation">In Consultation</option>
          <option value="Waiting">Waiting</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Not Came">Not Came</option>
        </select>
      </div>

      {/* Split Layout: 25% Left Patient List + 75% Right 4-Column Cards Grid */}
      <div className="apt-split-layout">
        <aside className="apt-left-list" aria-label="Patient Queue">
          <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 10 }}>
            PATIENT LIST ({filtered.length})
          </div>
          {filtered.length === 0 ? (
            <EmptyState title="No patients" subtitle="Adjust search or filter." />
          ) : (
            filtered.map((apt, idx) => {
              const isSelected = selectedId === apt.id;
              return (
                <button
                  key={apt.id}
                  type="button"
                  className={`apt-left-item ${isSelected ? 'apt-left-item--selected' : ''}`}
                  onClick={() => setSelectedId(apt.id)}
                >
                  <span className="apt-num-badge">{idx + 1}</span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        color: '#142033',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {apt.patientName}
                    </div>
                    <div
                      style={{
                        fontSize: 11.5,
                        color: '#64748b',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {apt.reason}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        <div className="apt-cards-grid">
          {filtered.length === 0 ? (
            <div className="table-card" style={{ gridColumn: '1 / -1' }}>
              <EmptyState />
            </div>
          ) : (
            filtered.map((apt) => {
              const isExpanded = selectedId === apt.id;
              const prio = getPriorityStyle(apt.priority);

              if (isExpanded) {
                return (
                  <div
                    key={apt.id}
                    className="apt-card apt-card--expanded"
                    onClick={() => goToEmr(apt)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') goToEmr(apt);
                    }}
                  >
                    <div className="apt-expanded-body">
                      {/* Left Section */}
                      <div style={{ textAlign: 'center' }}>
                        <div className="apt-expanded-photo">
                          {apt.patientName.charAt(0).toUpperCase()}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033' }}>
                          {apt.patientName}
                        </div>
                        <div style={{ marginTop: 4 }}>
                          <StatusBadge status={apt.status} />
                        </div>
                      </div>

                      {/* Right Section */}
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            paddingBottom: 8,
                            borderBottom: '1px solid #e5eaf0',
                            marginBottom: 10,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 700, fontSize: 15, color: '#142033' }}>
                              {apt.patientName}
                            </span>
                            <StatusBadge status={apt.status} />
                          </div>
                          <button
                            type="button"
                            className="modal-close"
                            aria-label="Close expanded card"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedId(null);
                            }}
                          >
                            <X size={14} />
                          </button>
                        </div>

                        {/* 5 Numbered Details (No Action: View row) */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.5 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#64748b' }}>1. Name</span>
                            <strong style={{ color: '#142033' }}>{apt.patientName}</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#64748b' }}>2. Appointment date</span>
                            <strong style={{ color: '#142033' }}>{apt.date}</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#64748b' }}>3. Age</span>
                            <strong style={{ color: '#142033' }}>{apt.age} Y</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#64748b' }}>4. Patient visit</span>
                            <strong style={{ color: '#142033' }}>{apt.type}</strong>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#64748b' }}>5. Status</span>
                            <strong style={{ color: '#142033' }}>{apt.status}</strong>
                          </div>
                        </div>

                        <div className="apt-card-actions">
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ background: '#00bf83', boxShadow: 'none' }}
                            onClick={(e) => updateStatus(e, apt, 'Completed')}
                          >
                            <CheckCircle2 size={14} /> Complete
                          </button>
                          <button
                            type="button"
                            className="btn-danger"
                            style={{ background: '#fee2e2', color: '#dc2626', borderColor: '#fecaca' }}
                            onClick={(e) => updateStatus(e, apt, 'Not Came')}
                          >
                            <XCircle size={14} /> Not Came
                          </button>
                          <button
                            type="button"
                            className="btn-primary"
                            style={{ background: '#00a6df', boxShadow: 'none' }}
                            onClick={(e) => updateStatus(e, apt, 'In Consultation', true)}
                          >
                            <Stethoscope size={14} /> Consult
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={apt.id}
                  className="apt-card"
                  onClick={() => goToEmr(apt)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') goToEmr(apt);
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                      <span
                        className="badge"
                        style={{ backgroundColor: prio.bg, color: prio.color }}
                      >
                        {apt.priority}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                      <PatientAvatar name={apt.patientName} />
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#142033', marginTop: 8 }}>
                        {apt.patientName}
                      </div>
                      <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                        {apt.reason}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 6 }}>
                        {apt.age} Y • {apt.gender}
                      </div>
                      <div style={{ fontSize: 11.5, fontWeight: 600, color: '#142033', marginTop: 2 }}>
                        {apt.uhid}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: 12,
                      paddingTop: 10,
                      borderTop: '1px solid #e5eaf0',
                    }}
                  >
                    <span className="badge badge--blue">
                      <Clock size={12} /> {apt.time}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* New Appointment Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="New Appointment">
        <form onSubmit={handleBook}>
          <div className="form-grid">
            <div className="form-field">
              <label>Patient Name</label>
              <input
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              />
              {errors.patientName && <span className="form-error">{errors.patientName}</span>}
            </div>
            <div className="form-field">
              <label>UHID</label>
              <input
                value={form.uhid}
                onChange={(e) => setForm({ ...form, uhid: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Date</label>
              <input
                type="date"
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
            <div className="form-field">
              <label>Visit Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="Consultation">Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Post-Op">Post-Op</option>
              </select>
            </div>
            <div className="form-field">
              <label>Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="form-field form-field--full">
              <label>Consultation Reason</label>
              <input
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="e.g. Urinary Symptoms"
              />
              {errors.reason && <span className="form-error">{errors.reason}</span>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Book Appointment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
