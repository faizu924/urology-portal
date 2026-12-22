import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, AlertTriangle } from 'lucide-react';
import Modal from '../components/Modal';
import PatientAvatar from '../components/PatientAvatar';

export default function LabTestModal({ isOpen, onClose, patient, labTest }) {
  const [tab, setTab] = useState('Present');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const activeParams = useMemo(() => {
    if (!labTest) return [];
    return tab === 'Previous' ? labTest.previousParameters : labTest.presentParameters;
  }, [labTest, tab]);

  const counts = useMemo(() => {
    return {
      All: activeParams.length,
      Abnormal: activeParams.filter((p) => p.status === 'Abnormal').length,
      Normal: activeParams.filter((p) => p.status === 'Normal').length,
    };
  }, [activeParams]);

  const filteredParams = useMemo(() => {
    const q = search.toLowerCase();
    return activeParams.filter((p) => {
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchSearch = !q || p.name.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [activeParams, statusFilter, search]);

  if (!labTest || !patient) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Laboratory Test" maxWidth={860}>
      {/* Patient & Report Info */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 12,
          padding: 14,
          borderRadius: 14,
          background: '#eaf6fc',
          border: '1px solid #bae6fd',
          marginBottom: 14,
        }}
      >
        <div className="patient-cell">
          <PatientAvatar name={patient.name} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#142033' }}>{patient.name}</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>
              {patient.uhid} • {patient.gender} • {patient.age} Y
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033' }}>{labTest.name}</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>
            {labTest.department} • {labTest.reportDate}
          </div>
        </div>
      </div>

      {/* Report Navigation Tabs */}
      <div className="filter-pills" style={{ marginBottom: 14 }}>
        {['Previous', 'Present', 'Compare'].map((t) => (
          <button
            key={t}
            type="button"
            className={`filter-pill ${tab === t ? 'filter-pill--active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Test Parameters Header & Filters */}
      <div className="toolbar-row" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <strong style={{ fontSize: 14, color: '#142033' }}>Test Parameters</strong>
          <button
            type="button"
            className="btn-mint"
            style={{ padding: '4px 12px', fontSize: 12 }}
            onClick={() => setTab('Present')}
          >
            Present Report
          </button>
        </div>

        <div className="toolbar-right">
          <div className="search-box" style={{ minWidth: 190, padding: '5px 12px' }}>
            <Search size={14} color="#64748b" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search parameters..."
            />
          </div>
          {['All', 'Abnormal', 'Normal'].map((f) => (
            <button
              key={f}
              type="button"
              className={`filter-pill ${statusFilter === f ? 'filter-pill--active' : ''}`}
              style={{ padding: '5px 11px', fontSize: 12 }}
              onClick={() => setStatusFilter(f)}
            >
              {f} ({counts[f]})
            </button>
          ))}
        </div>
      </div>

      {/* Parameters Display */}
      {tab === 'Compare' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12.5, color: '#64748b', marginBottom: 8 }}>
              PREVIOUS REPORT
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {labTest.previousParameters.map((p) => (
                <div
                  key={p.name}
                  className={`param-card ${p.status === 'Abnormal' ? 'param-card--abnormal' : ''}`}
                >
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, margin: '4px 0' }}>
                    {p.value} {p.unit}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#64748b' }}>Ref: {p.range}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12.5, color: '#009b90', marginBottom: 8 }}>
              PRESENT REPORT
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {labTest.presentParameters.map((p) => (
                <div
                  key={p.name}
                  className={`param-card ${p.status === 'Abnormal' ? 'param-card--abnormal' : ''}`}
                >
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, margin: '4px 0' }}>
                    {p.value} {p.unit}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#64748b' }}>Ref: {p.range}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="param-grid">
          {filteredParams.map((p) => {
            const isAbnormal = p.status === 'Abnormal';
            return (
              <div
                key={p.name}
                className={`param-card ${isAbnormal ? 'param-card--abnormal' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: '#142033' }}>{p.name}</span>
                  {isAbnormal ? (
                    <AlertTriangle size={15} color="#dc2626" />
                  ) : (
                    <CheckCircle2 size={15} color="#15803d" />
                  )}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, margin: '6px 0 2px', color: '#142033' }}>
                  {p.value} <span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>{p.unit}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                  <span style={{ color: '#64748b' }}>Ref: {p.range}</span>
                  <span style={{ fontWeight: 600, color: isAbnormal ? '#dc2626' : '#15803d' }}>
                    {p.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="modal-footer">
        <button type="button" className="btn-primary" onClick={onClose}>
          Done
        </button>
      </div>
    </Modal>
  );
}
