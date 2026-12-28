import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from '../components/Modal';

export default function HigherAlertsModal({ isOpen, onClose, patient, alert }) {
  if (!alert || !patient) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Higher Alerts" maxWidth={620}>
      {/* Alert Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 12,
          padding: 12,
          borderRadius: 12,
          background: '#fef2f2',
          border: '1px solid #fecaca',
          marginBottom: 14,
        }}
      >
        <AlertTriangle size={22} color="#dc2626" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{ fontSize: 14.5, color: '#142033' }}>{alert.title}</strong>
            <span className="badge badge--red">{alert.priority}</span>
          </div>
          <div style={{ fontSize: 12.5, color: '#4b5563', marginTop: 4 }}>
            {alert.description}
          </div>
        </div>
      </div>

      {/* Patient Information */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 10,
          padding: 12,
          borderRadius: 12,
          background: '#f5f7fa',
          border: '1px solid #e5eaf0',
          marginBottom: 14,
          fontSize: 12.5,
        }}
      >
        <div>
          <div style={{ fontSize: 11, color: '#64748b' }}>Patient Name</div>
          <strong>{patient.name}</strong>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#64748b' }}>UHID / MRN</div>
          <strong>{patient.uhid}</strong>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#64748b' }}>Age</div>
          <strong>{patient.age} Y</strong>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#64748b' }}>Detected Date &amp; Time</div>
          <strong>{alert.detectedAt}</strong>
        </div>
      </div>

      {/* Clinical Significance */}
      <div
        style={{
          padding: 12,
          borderRadius: 12,
          background: '#eaf6fc',
          border: '1px solid #bae6fd',
          marginBottom: 12,
          fontSize: 12.5,
        }}
      >
        <div style={{ fontWeight: 700, color: '#0369a1', marginBottom: 4 }}>
          Clinical Significance
        </div>
        <div style={{ color: '#142033' }}>{alert.clinicalSignificance}</div>
      </div>

      {/* Recommended Actions */}
      <div
        style={{
          padding: 12,
          borderRadius: 12,
          background: '#e8faf4',
          border: '1px solid #a7f3d0',
          fontSize: 12.5,
        }}
      >
        <div style={{ fontWeight: 700, color: '#0f766e', marginBottom: 6 }}>
          Recommended Actions
        </div>
        <ul style={{ margin: 0, paddingLeft: 18, color: '#142033' }}>
          {(alert.recommendedActions || []).map((act, i) => (
            <li key={i} style={{ marginBottom: 4 }}>
              {act}
            </li>
          ))}
        </ul>
      </div>

      <div className="modal-footer">
        <button type="button" className="btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </Modal>
  );
}
