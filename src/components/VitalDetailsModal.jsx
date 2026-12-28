import React, { useState } from 'react';
import {
  HeartPulse,
  ArrowLeft,
  Heart,
  Activity,
  Wind,
  Thermometer,
  Scale,
  Gauge,
} from 'lucide-react';
import Modal from './Modal';
import PatientAvatar from './PatientAvatar';

function getStatusBadge(status = 'Normal') {
  if (status === 'Critical') return { bg: '#fee2e2', color: '#dc2626' };
  if (status === 'Warning') return { bg: '#fef3c7', color: '#d97706' };
  if (status === 'Not Recorded') return { bg: '#f1f5f9', color: '#64748b' };
  return { bg: '#e8faf4', color: '#009b90' };
}

export default function VitalDetailsModal({
  isOpen,
  onClose,
  patient,
  presentVitals,
  previousVitals,
}) {
  const [tab, setTab] = useState('Present');

  if (!patient || !presentVitals) return null;

  const prev = previousVitals || {
    bp: '130/84 mmHg',
    pulse: '80 bpm',
    spo2: '97%',
    temperature: '98.6 °F',
    weight: '75 kg',
    bmi: '24.5 kg/m²',
    recordedDate: 'Nov 28, 2026',
  };

  const vitalItems = [
    {
      key: 'bp',
      name: 'Blood Pressure (BP)',
      desc: 'Recorded blood pressure measurement',
      icon: Heart,
      presentVal: presentVitals.bp || 'Not Recorded',
      prevVal: prev.bp || 'Not Recorded',
      status: presentVitals.bp ? 'Normal' : 'Not Recorded',
    },
    {
      key: 'pulse',
      name: 'Heart Rate (Pulse)',
      desc: 'Recorded heart rate measurement',
      icon: Activity,
      presentVal: presentVitals.pulse || 'Not Recorded',
      prevVal: prev.pulse || 'Not Recorded',
      status: presentVitals.pulse ? 'Normal' : 'Not Recorded',
    },
    {
      key: 'spo2',
      name: 'SpO2 (Oxygen Saturation)',
      desc: 'Recorded blood oxygen saturation percentage',
      icon: Wind,
      presentVal: presentVitals.spo2 || 'Not Recorded',
      prevVal: prev.spo2 || 'Not Recorded',
      status: presentVitals.spo2 ? 'Normal' : 'Not Recorded',
    },
    {
      key: 'temperature',
      name: 'Body Temperature',
      desc: 'Recorded body temperature measurement',
      icon: Thermometer,
      presentVal: presentVitals.temperature || 'Not Recorded',
      prevVal: prev.temperature || 'Not Recorded',
      status: presentVitals.temperature ? 'Normal' : 'Not Recorded',
    },
    {
      key: 'weight',
      name: 'Body Weight',
      desc: 'Recorded patient body weight',
      icon: Scale,
      presentVal: presentVitals.weight || 'Not Recorded',
      prevVal: prev.weight || 'Not Recorded',
      status: presentVitals.weight ? 'Normal' : 'Not Recorded',
    },
    {
      key: 'bmi',
      name: 'Body Mass Index (BMI)',
      desc: 'Calculated body mass index',
      icon: Gauge,
      presentVal: presentVitals.bmi || 'Not Recorded',
      prevVal: prev.bmi || 'Not Recorded',
      status: presentVitals.bmi ? 'Normal' : 'Not Recorded',
    },
  ];

  const bannerText =
    tab === 'Previous'
      ? `Previous visit (${prev.recordedDate}) - Historical vital readings.`
      : tab === 'Compare'
      ? `Compare - Side-by-side comparison (${prev.recordedDate} vs ${presentVitals.recordedDate}).`
      : 'Present visit - Current vital readings and latest trend.';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Vital Details" maxWidth={960}>
      {/* Subtitle & Tabs Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginTop: -6,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: '#eaf6fc',
              color: '#00a6df',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <HeartPulse size={18} />
          </span>
          <span style={{ fontSize: 12.5, color: '#64748b' }}>
            Track and monitor all vital signs for this patient.
          </span>
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${tab === 'Previous' ? 'filter-pill--active' : ''}`}
            onClick={() => setTab('Previous')}
          >
            <ArrowLeft size={13} /> Previous
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'Present' ? 'filter-pill--active' : ''}`}
            onClick={() => setTab('Present')}
          >
            Present
          </button>
          <button
            type="button"
            className={`filter-pill ${tab === 'Compare' ? 'filter-pill--active' : ''}`}
            onClick={() => setTab('Compare')}
          >
            Compare
          </button>
        </div>
      </div>

      {/* Patient Information Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          padding: 12,
          borderRadius: 14,
          background: '#ffffff',
          border: '1px solid #e5eaf0',
          marginBottom: 12,
        }}
      >
        <div className="patient-cell">
          <PatientAvatar name={patient.name} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#142033' }}>{patient.name}</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>
              {patient.uhid} • {patient.age} Y • {patient.gender}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="badge badge--blue">Latest: {presentVitals.recordedDate}</span>
          <span className="badge badge--teal">6 readings</span>
        </div>
      </div>

      {/* Dynamic Info Banner */}
      <div
        style={{
          padding: '10px 14px',
          borderRadius: 12,
          background: '#eaf6fc',
          border: '1px solid #bae6fd',
          color: '#0369a1',
          fontSize: 12.5,
          fontWeight: 600,
          marginBottom: 12,
        }}
      >
        {bannerText}
      </div>

      {/* Scrollable Vital Reading Cards */}
      <div
        style={{
          maxHeight: '42vh',
          overflowY: 'auto',
          paddingRight: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {vitalItems.map((item) => {
          const Icon = item.icon;
          const badge = getStatusBadge(item.status);
          const displayVal = tab === 'Previous' ? item.prevVal : item.presentVal;
          const displayDate =
            tab === 'Previous' ? prev.recordedDate : presentVitals.recordedDate;

          return (
            <div
              key={item.key}
              style={{
                background: '#ffffff',
                border: '1px solid #e5eaf0',
                borderRadius: 14,
                padding: '12px 16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: '#eaf6fc',
                    color: '#00a6df',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={16} />
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: '#142033' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#64748b' }}>{item.desc}</div>
                </div>
              </div>

              {tab === 'Compare' ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    paddingTop: 8,
                    borderTop: '1px solid #e5eaf0',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>
                      Previous ({prev.recordedDate})
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#142033' }}>
                      {item.prevVal}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#009b90' }}>
                      Present ({presentVitals.recordedDate})
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#142033' }}>
                      {item.presentVal}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    paddingTop: 8,
                    borderTop: '1px solid #e5eaf0',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Latest reading</div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: '#142033' }}>
                      {displayVal}
                    </div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>{displayDate}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>
                      Clinical status
                    </div>
                    <span
                      className="badge"
                      style={{ backgroundColor: badge.bg, color: badge.color }}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fixed Footer */}
      <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: '#64748b' }}>
          {tab} visit | Normal / Clinical status
        </span>
        <button
          type="button"
          className="btn-primary"
          style={{ background: '#00a6df', boxShadow: 'none' }}
          onClick={onClose}
        >
          Done
        </button>
      </div>
    </Modal>
  );
}
