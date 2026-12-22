import React from 'react';
import { Stethoscope } from 'lucide-react';

export default function TodayConsultationCard({
  patient,
  appointment,
  onOpenModal,
}) {
  const doctorName = appointment?.doctor || 'Dr. Vikram Rao';
  const time = appointment?.time || '09:00 AM';
  const reason = appointment?.reason || 'Urinary Symptoms Review';

  return (
    <section
      className="emr-section-card"
      style={{
        background: '#ffffff',
        border: '1px solid #e5eaf0',
        borderRadius: 16,
        padding: '14px 18px',
      }}
    >
      {/* Card Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 14,
          paddingBottom: 10,
          borderBottom: '1px solid #e5eaf0',
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: '#64748b',
          }}
        >
          TODAY CONSULTATION FORM
        </span>
        <button
          type="button"
          className="btn-primary"
          style={{ background: '#00a6df', boxShadow: 'none', padding: '7px 14px', fontSize: 12.5 }}
          onClick={onOpenModal}
        >
          <Stethoscope size={14} /> Today Consultation
        </button>
      </div>

      {/* 4 Equally Spaced Columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 14,
          alignItems: 'start',
        }}
      >
        <div>
          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>Patient</div>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033' }}>
            {patient.name}
          </div>
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 1 }}>{patient.uhid}</div>
        </div>

        <div>
          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>Doctor</div>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033' }}>
            {doctorName}
          </div>
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 1 }}>
            Urology &amp; Surgeries
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>Appointments</div>
          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033' }}>{time}</div>
        </div>

        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3 }}>Consultation Type</div>
          <div
            title={reason}
            style={{
              fontWeight: 700,
              fontSize: 13.5,
              color: '#142033',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {reason}
          </div>
        </div>
      </div>
    </section>
  );
}
