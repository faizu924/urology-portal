import React, { useState, useMemo } from 'react';
import {
  FolderPlus,
  Plus,
  Search,
  Users,
  Stethoscope,
  BedDouble,
  UserPlus,
  Clock,
  MoreHorizontal,
} from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';

const PAGE_SIZE = 5;

export default function PatientRecords({ patients, setPatients, addToast }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [viewPatient, setViewPatient] = useState(null);
  const [editingPatient, setEditingPatient] = useState(null);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: 'Male',
    mobile: '',
    category: 'OPD',
    diagnosis: '',
    status: 'Active',
    notes: '',
  });
  const [errors, setErrors] = useState({});

  const categories = [
    { key: 'All', label: 'All Patients', count: patients.length + 320, icon: Users, bg: '#dbeafe', color: '#1d4ed8' },
    { key: 'OPD', label: 'OPD Patients', count: 146, icon: Stethoscope, bg: '#dcfce7', color: '#15803d' },
    { key: 'IPD', label: 'IPD Patients', count: 18, icon: BedDouble, bg: '#ffedd5', color: '#c2410c' },
    { key: 'Pre-Operative', label: 'Pre-Operative', count: 12, icon: UserPlus, bg: '#f3e8ff', color: '#7e22ce' },
    { key: 'Post-Operative', label: 'Post-Operative', count: 20, icon: Clock, bg: '#fce7f3', color: '#be185d' },
  ];

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchGender = genderFilter === 'All' || p.gender === genderFilter;
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.mobile.toLowerCase().includes(q);
      return matchCat && matchGender && matchStatus && matchSearch;
    });
  }, [patients, selectedCategory, genderFilter, statusFilter, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const openAdd = () => {
    setEditingPatient(null);
    setForm({
      name: '',
      age: '',
      gender: 'Male',
      mobile: '',
      category: 'OPD',
      diagnosis: '',
      status: 'Active',
      notes: '',
    });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingPatient(p);
    setForm({ ...p });
    setErrors({});
    setViewPatient(null);
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Patient name is required';
    if (!form.age) errs.age = 'Age is required';
    if (!form.diagnosis.trim()) errs.diagnosis = 'Diagnosis is required';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    if (editingPatient) {
      setPatients((prev) =>
        prev.map((p) =>
          p.id === editingPatient.id ? { ...p, ...form, age: Number(form.age) } : p
        )
      );
      addToast('Patient record updated');
    } else {
      const newP = {
        ...form,
        id: `BLH240${Math.floor(987 + Math.random() * 90)}`,
        age: Number(form.age),
        bloodGroup: 'O+',
        allergies: 'None',
      };
      setPatients((prev) => [newP, ...prev]);
      addToast(`Registered ${newP.name} (${newP.id})`);
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header-card">
        <div className="page-header-left">
          <div className="page-header-icon">
            <FolderPlus size={22} />
          </div>
          <div>
            <h1 className="page-title">Patient Records</h1>
            <p className="page-subtitle">
              View and manage patient medical records, history and treatment plans
            </p>
          </div>
        </div>
        <button type="button" className="btn-primary" onClick={openAdd}>
          <Plus size={16} />
          Add Patient
        </button>
      </div>

      <div className="records-layout">
        {/* Left Category Filter Cards */}
        <div className="category-list">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                className={`category-item ${active ? 'category-item--active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setCurrentPage(1);
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <Icon size={16} color={cat.color} />
                  {cat.label}
                </span>
                <span
                  className="category-count"
                  style={{ background: cat.bg, color: cat.color }}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Table Panel */}
        <div>
          <div className="toolbar-row">
            <div className="search-box" style={{ flex: 1 }}>
              <Search size={15} color="#6b7280" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by Name, UHID or Mobile"
              />
            </div>

            <div className="toolbar-right">
              <select
                className="select-pill"
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
              >
                <option value="All">All Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <select
                className="select-pill"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Recovering">Recovering</option>
                <option value="Admitted">Admitted</option>
                <option value="Pre-Op">Pre-Op</option>
              </select>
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
                      <th>Patient Name</th>
                      <th>Age</th>
                      <th>Gender</th>
                      <th>UHID</th>
                      <th>Category</th>
                      <th>Diagnosis</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div className="patient-cell">
                            <PatientAvatar name={p.name} />
                            <span>{p.name}</span>
                          </div>
                        </td>
                        <td>{p.age} Y</td>
                        <td>{p.gender}</td>
                        <td style={{ color: '#4b5563' }}>{p.id}</td>
                        <td>
                          <span className="badge badge--blue">{p.category}</span>
                        </td>
                        <td>{p.diagnosis}</td>
                        <td>
                          <StatusBadge status={p.status} />
                        </td>
                        <td>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => setViewPatient(p)}
                            title="View Profile"
                          >
                            <MoreHorizontal size={16} />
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
        </div>
      </div>

      {/* View Patient Profile Modal */}
      <Modal
        isOpen={Boolean(viewPatient)}
        onClose={() => setViewPatient(null)}
        title="Patient Medical Profile"
      >
        {viewPatient && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <PatientAvatar name={viewPatient.name} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{viewPatient.name}</div>
                <div style={{ fontSize: 12.5, color: '#6b7280' }}>
                  {viewPatient.id} • {viewPatient.age} Y • {viewPatient.gender} • {viewPatient.mobile}
                </div>
              </div>
            </div>
            <div className="form-grid" style={{ background: '#f8fafc', padding: 12, borderRadius: 12 }}>
              <div>
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Category</div>
                <strong>{viewPatient.category}</strong>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Status</div>
                <StatusBadge status={viewPatient.status} />
              </div>
              <div className="form-field--full">
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Primary Diagnosis</div>
                <strong>{viewPatient.diagnosis}</strong>
              </div>
              <div className="form-field--full">
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>Clinical Notes</div>
                <div>{viewPatient.notes || 'No additional notes recorded.'}</div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-ghost" onClick={() => setViewPatient(null)}>
                Close
              </button>
              <button type="button" className="btn-primary" onClick={() => openEdit(viewPatient)}>
                Edit Profile
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add / Edit Patient Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingPatient ? 'Edit Patient Record' : 'Register New Patient'}
      >
        <form onSubmit={handleSave}>
          <div className="form-grid">
            <div className="form-field">
              <label>Full Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Arun Kumar"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-field">
              <label>Age</label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                placeholder="42"
              />
              {errors.age && <span className="form-error">{errors.age}</span>}
            </div>
            <div className="form-field">
              <label>Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="form-field">
              <label>Mobile</label>
              <input
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="98401 22310"
              />
            </div>
            <div className="form-field">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="OPD">OPD</option>
                <option value="IPD">IPD</option>
                <option value="Pre-Operative">Pre-Operative</option>
                <option value="Post-Operative">Post-Operative</option>
              </select>
            </div>
            <div className="form-field">
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Recovering">Recovering</option>
                <option value="Admitted">Admitted</option>
                <option value="Pre-Op">Pre-Op</option>
              </select>
            </div>
            <div className="form-field form-field--full">
              <label>Diagnosis</label>
              <input
                value={form.diagnosis}
                onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
                placeholder="e.g. BPH (Prostate)"
              />
              {errors.diagnosis && <span className="form-error">{errors.diagnosis}</span>}
            </div>
            <div className="form-field form-field--full">
              <label>Clinical Notes</label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingPatient ? 'Save Changes' : 'Register Patient'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
