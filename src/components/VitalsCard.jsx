import React from 'react';
import { Activity } from 'lucide-react';

export default function VitalsCard({ vitals, onOpenModal }) {
  return (
    <section
      className="emr-section-card"
      onClick={onOpenModal}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onOpenModal();
      }}
      style={{
        cursor: 'pointer',
        transition: 'transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#00a6df';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 166, 223, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#e5eaf0';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(15, 23, 42, 0.04)';
      }}
    >
      <h2 className="emr-section-title">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <Activity size={16} color="#00a6df" /> Vitals – Today
        </span>
        <span style={{ fontSize: 11, fontWeight: 500, color: '#64748b' }}>
          {vitals.recordedDate}
        </span>
      </h2>
      <div className="vitals-grid">
        <div className="vital-box">
          <div className="vital-label">Blood Pressure</div>
          <div className="vital-val">{vitals.bp}</div>
        </div>
        <div className="vital-box">
          <div className="vital-label">Pulse</div>
          <div className="vital-val">{vitals.pulse}</div>
        </div>
        <div className="vital-box">
          <div className="vital-label">Weight</div>
          <div className="vital-val">{vitals.weight}</div>
        </div>
        <div className="vital-box">
          <div className="vital-label">Temperature</div>
          <div className="vital-val">{vitals.temperature}</div>
        </div>
        <div className="vital-box">
          <div className="vital-label">BMI</div>
          <div className="vital-val">{vitals.bmi}</div>
        </div>
        <div className="vital-box">
          <div className="vital-label">SpO2</div>
          <div className="vital-val">{vitals.spo2}</div>
        </div>
      </div>
    </section>
  );
}
