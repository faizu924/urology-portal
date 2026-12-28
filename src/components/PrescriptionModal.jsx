import React, { useState } from 'react';
import { Pill, Printer } from 'lucide-react';
import Modal from '../components/Modal';
import BloomLifeLogo from '../assets/BloomLifeLogo';

export default function PrescriptionModal({ isOpen, onClose, patient, prescriptions }) {
  const [version, setVersion] = useState('present');

  if (!patient || !prescriptions) return null;
  const rx = version === 'previous' ? prescriptions.previous : prescriptions.present;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Prescription" maxWidth={860}>
      <div className="print-area">
        {/* Branding & Toggle Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            paddingBottom: 12,
            borderBottom: '1px solid #e5eaf0',
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <BloomLifeLogo />
            <div style={{ borderLeft: '1px solid #e5eaf0', paddingLeft: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 15, color: '#142033' }}>
                <Pill size={16} color="#009b90" />
                {rx.department} Prescription
              </div>
              <div style={{ fontSize: 12, color: '#64748b' }}>
                {rx.id} • {rx.date}
              </div>
            </div>
          </div>

          <div className="filter-pills no-print">
            <button
              type="button"
              className={`filter-pill ${version === 'previous' ? 'filter-pill--active' : ''}`}
              onClick={() => setVersion('previous')}
            >
              Previous
            </button>
            <button
              type="button"
              className={`filter-pill ${version === 'present' ? 'filter-pill--active' : ''}`}
              onClick={() => setVersion('present')}
            >
              Present
            </button>
          </div>
        </div>

        {/* Patient Info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 10,
            padding: 12,
            borderRadius: 12,
            background: '#eaf6fc',
            border: '1px solid #bae6fd',
            marginBottom: 14,
            fontSize: 12.5,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Patient Name</div>
            <strong>{patient.name}</strong>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Age &amp; Gender</div>
            <strong>{patient.age} Y / {patient.gender}</strong>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>UHID</div>
            <strong>{patient.uhid}</strong>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Prescribed Doctor</div>
            <strong>{rx.doctor}</strong>
          </div>
        </div>

        {/* Medicine Table */}
        <div style={{ overflowX: 'auto', marginBottom: 14 }}>
          <table className="rx-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Medicine Name</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Duration</th>
                <th>Instructions</th>
              </tr>
            </thead>
            <tbody>
              {rx.medicines.map((m, idx) => (
                <tr key={m.name}>
                  <td>{idx + 1}</td>
                  <td>
                    <div style={{ fontWeight: 700, color: '#142033' }}>{m.name}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b' }}>{m.description}</div>
                  </td>
                  <td>{m.dosage}</td>
                  <td style={{ fontWeight: 600, color: '#009b90' }}>{m.frequency}</td>
                  <td>{m.duration}</td>
                  <td>{m.instructions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Advice / Notes */}
        <div
          style={{
            padding: 12,
            borderRadius: 12,
            background: '#e8faf4',
            border: '1px solid #a7f3d0',
            fontSize: 12.5,
          }}
        >
          <div style={{ fontWeight: 700, color: '#0f766e', marginBottom: 4 }}>
            Doctor&apos;s Advice &amp; Instructions
          </div>
          <div style={{ color: '#142033' }}>{rx.advice}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="modal-footer no-print" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: '#64748b' }}>
          Present Prescription – A4 Portrait Print / Save as PDF
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn-mint" onClick={() => window.print()}>
            <Printer size={14} /> Print Prescription
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
