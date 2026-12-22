import React from 'react';
import { FileText, Stethoscope, Printer, Download } from 'lucide-react';
import Modal from '../components/Modal';

export default function VisitSummaryModal({ isOpen, onClose, patient, visitSummary }) {
  if (!patient || !visitSummary) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Visit Summary" maxWidth={780}>
      <div className="print-area">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, color: '#64748b', fontSize: 12.5 }}>
          <FileText size={16} color="#00a6df" />
          <span>Patient Consultation Overview • {patient.name} ({patient.uhid})</span>
        </div>

        {/* Visit Information */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 10,
            padding: 12,
            borderRadius: 12,
            background: '#eaf6fc',
            border: '1px solid #bae6fd',
            marginBottom: 16,
            fontSize: 12.5,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Visit Date</div>
            <strong>{visitSummary.visitDate}</strong>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Visit Type</div>
            <strong>{visitSummary.visitType}</strong>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Attending Doctor</div>
            <strong>{visitSummary.doctor}</strong>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Department</div>
            <strong>{visitSummary.department}</strong>
          </div>
        </div>

        {/* Visit Summary History */}
        <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033', marginBottom: 8 }}>
          Visit Summary History
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
          {visitSummary.history.map((h) => (
            <div
              key={h.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 12,
                padding: 12,
                borderRadius: 12,
                border: '1px solid #e5eaf0',
                background: '#f5f7fa',
              }}
            >
              <div style={{ display: 'flex', gap: 10 }}>
                <Stethoscope size={17} color="#009b90" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#142033' }}>{h.title}</div>
                  <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 2 }}>{h.description}</div>
                </div>
              </div>
              <span style={{ fontSize: 11.5, color: '#64748b', whiteSpace: 'nowrap' }}>{h.date}</span>
            </div>
          ))}
        </div>

        {/* Clinical Context */}
        <div
          style={{
            padding: 12,
            borderRadius: 12,
            background: '#eaf6fc',
            border: '1px solid #bae6fd',
            fontSize: 12.5,
          }}
        >
          <div style={{ fontWeight: 700, color: '#0369a1', marginBottom: 4 }}>
            Clinical Context
          </div>
          <div style={{ color: '#142033' }}>{visitSummary.clinicalContext}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="modal-footer no-print" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: '#64748b' }}>
          {patient.name} • {patient.uhid}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn-mint" onClick={() => window.print()}>
            <Printer size={14} /> Print Summary
          </button>
          <button type="button" className="btn-primary" onClick={() => window.print()}>
            <Download size={14} /> Download PDF
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
