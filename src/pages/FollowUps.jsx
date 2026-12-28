import React, { useState, useMemo } from 'react';
import { Link2, Plus, Search, CalendarDays, Bell } from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 5;

export default function FollowUps({ followUps, setFollowUps, patients, addToast }) {
  const [categoryFilter, setCategoryFilter] = useState('Upcoming');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [addModal, setAddModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({
    patientName: patients[0]?.name || '',
    date: 'Dec 29, 2026',
    category: 'Post-Op',
    followUpType: '',
    reminder: '1 day before',
    status: 'Scheduled',
  });
  const [error, setError] = useState('');

  const counts = useMemo(() => {
    return {
      Upcoming: followUps.length + 10,
      'Post-Op': followUps.filter((f) => f.category === 'Post-Op').length + 7,
      'Stent / Catheter':
        followUps.filter((f) => f.category === 'Stent / Catheter').length + 4,
      Onco: followUps.filter((f) => f.category === 'Onco').length + 1,
    };
  }, [followUps]);

  const filtered = useMemo(() => {
    return followUps.filter((f) => {
      const matchCat = categoryFilter === 'Upcoming' || f.category === categoryFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        f.patientName.toLowerCase().includes(q) ||
        f.uhid.toLowerCase().includes(q) ||
        f.followUpType.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [followUps, categoryFilter, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const openAdd = () => {
    setEditItem(null);
    setForm({
      patientName: patients[0]?.name || '',
      date: 'Dec 29, 2026',
      category: 'Post-Op',
      followUpType: '',
      reminder: '1 day before',
      status: 'Scheduled',
    });
    setError('');
    setAddModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({ ...item });
    setError('');
    setAddModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.followUpType.trim()) {
      setError('Follow-up type is required');
      return;
    }
    if (editItem) {
      setFollowUps((prev) =>
        prev.map((f) => (f.id === editItem.id ? { ...f, ...form } : f))
      );
      addToast('Follow-up updated');
    } else {
      const patient = patients.find((p) => p.name === form.patientName) || patients[0];
      const newFu = {
        id: `FU-${Math.floor(905 + Math.random() * 90)}`,
        date: form.date,
        patientName: patient.name,
        uhid: patient.id,
        age: patient.age,
        category: form.category,
        followUpType: form.followUpType,
        reminder: form.reminder,
        status: form.status,
      };
      setFollowUps((prev) => [newFu, ...prev]);
      addToast(`Follow-up scheduled for ${patient.name}`);
    }
    setAddModal(false);
  };

  return (
    <div>
      <div className="page-header-card">
        <div className="page-header-left">
          <div className="page-header-icon">
            <Link2 size={22} />
          </div>
          <div>
            <h1 className="page-title">Follow-ups</h1>
            <p className="page-subtitle">
              Manage post-operative, stent/catheter and ongoing follow-up visits
            </p>
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={openAdd}>
          <Plus size={16} />
          Add Follow-up
        </button>
      </div>

      <div className="toolbar-row">
        <div className="filter-pills">
          {['Upcoming', 'Post-Op', 'Stent / Catheter', 'Onco'].map((tab) => {
            const active = categoryFilter === tab;
            let extra = '';
            if (!active && tab === 'Post-Op') extra = 'filter-pill--mint';
            if (!active && tab === 'Stent / Catheter') extra = 'filter-pill--purple';
            if (!active && tab === 'Onco') extra = 'filter-pill--peach';
            return (
              <button
                key={tab}
                type="button"
                className={`filter-pill ${active ? 'filter-pill--active' : extra}`}
                onClick={() => {
                  setCategoryFilter(tab);
                  setCurrentPage(1);
                }}
              >
                {tab} ({String(counts[tab]).padStart(2, '0')})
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
                  <th>Date</th>
                  <th>Patient</th>
                  <th>Age</th>
                  <th>Follow-up Type</th>
                  <th>Reminder</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((f) => (
                  <tr
                    key={f.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => openEdit(f)}
                    title="Click to reschedule or update status"
                  >
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <CalendarDays size={14} color="#6b7280" />
                        {f.date}
                      </span>
                    </td>
                    <td>
                      <div className="patient-cell">
                        <PatientAvatar name={f.patientName} />
                        <span>{f.patientName}</span>
                      </div>
                    </td>
                    <td>{f.age} Y</td>
                    <td>
                      <span className="badge badge--blue">{f.followUpType}</span>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Bell size={14} color="#6b7280" />
                        {f.reminder}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={f.status} />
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

      <Modal
        isOpen={addModal}
        onClose={() => setAddModal(false)}
        title={editItem ? 'Reschedule / Update Follow-up' : 'Add Follow-up'}
      >
        <form onSubmit={handleSave}>
          <div className="form-grid">
            <div className="form-field">
              <label>Patient</label>
              <select
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                disabled={Boolean(editItem)}
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.id})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Follow-up Date</label>
              <input
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Post-Op">Post-Op</option>
                <option value="Stent / Catheter">Stent / Catheter</option>
                <option value="Onco">Onco</option>
              </select>
            </div>
            <div className="form-field">
              <label>Reminder</label>
              <select
                value={form.reminder}
                onChange={(e) => setForm({ ...form, reminder: e.target.value })}
              >
                <option value="1 day before">1 day before</option>
                <option value="2 days before">2 days before</option>
                <option value="Same day morning">Same day morning</option>
              </select>
            </div>
            <div className="form-field">
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div className="form-field form-field--full">
              <label>Follow-up Type</label>
              <input
                value={form.followUpType}
                onChange={(e) => {
                  setForm({ ...form, followUpType: e.target.value });
                  setError('');
                }}
                placeholder="e.g. Stent Removal (DJ), Post-Op (TURP Review)"
              />
              {error && <span className="form-error">{error}</span>}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setAddModal(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editItem ? 'Update Follow-up' : 'Schedule Follow-up'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
