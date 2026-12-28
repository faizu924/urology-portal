import React, { useState, useEffect } from 'react';
import { Plus, Printer, CheckCircle2 } from 'lucide-react';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';
import BloomLifeLogo from '../assets/BloomLifeLogo';

const LAB_OPTIONS = ['Urine Routine & Culture', 'Serum PSA & RFT', 'CBC & Coagulation Profile'];
const RADIOLOGY_OPTIONS = ['Ultrasound HBS (KUB)', 'CT KUB (Stone Evaluation)', 'KUB X-Ray'];
const VACCINE_OPTIONS = ['Hepatitis B', 'Pneumococcal (PCV13)', 'Tetanus Toxoid (TT)'];

export default function TodayConsultationModal({
  isOpen,
  onClose,
  patient,
  appointment,
  vitals,
  onSaveConsultation,
}) {
  const [bp, setBp] = useState(vitals.bp || '');
  const [spo2, setSpo2] = useState(vitals.spo2 || '');
  const [respRate, setRespRate] = useState(vitals.respRate || '16 /min');
  const [pulse, setPulse] = useState(vitals.pulse || '');
  const [assessment, setAssessment] = useState('');
  const [medications, setMedications] = useState([
    { name: '', dosage: '', frequency: '', duration: '' },
  ]);
  const [moveToReferral, setMoveToReferral] = useState(false);
  const [advice, setAdvice] = useState('');
  const [nextVisit, setNextVisit] = useState('');
  const [selectedLabs, setSelectedLabs] = useState([]);
  const [selectedRad, setSelectedRad] = useState([]);
  const [selectedVac, setSelectedVac] = useState([]);
  const [isDirty, setIsDirty] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setBp(vitals.bp || '');
      setSpo2(vitals.spo2 || '');
      setRespRate(vitals.respRate || '16 /min');
      setPulse(vitals.pulse || '');
      setIsDirty(false);
      setError('');
    }
  }, [isOpen, vitals]);

  const handleCloseAttempt = () => {
    if (isDirty) {
      setConfirmDiscard(true);
    } else {
      onClose();
    }
  };

  const toggleItem = (list, setList, item) => {
    setIsDirty(true);
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const addMedRow = () => {
    setIsDirty(true);
    setMedications((prev) => [...prev, { name: '', dosage: '', frequency: '', duration: '' }]);
  };

  const updateMed = (idx, field, value) => {
    setIsDirty(true);
    setMedications((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!bp.trim() || !pulse.trim() || !spo2.trim()) {
      setError('Blood pressure, SpO2, and Pulse rate are required.');
      return;
    }
    onSaveConsultation({
      vitals: { bp, spo2, respRate, pulse },
      assessment,
      medications: medications.filter((m) => m.name.trim()),
      moveToReferral,
      advice,
      nextVisit,
      investigations: {
        labs: selectedLabs,
        radiology: selectedRad,
        vaccines: selectedVac,
      },
    });
    setIsDirty(false);
    onClose();
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={handleCloseAttempt}
        title="Today's consultation form"
        maxWidth={1120}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 12,
            color: '#64748b',
            marginTop: -8,
            marginBottom: 14,
            paddingBottom: 10,
            borderBottom: '1px solid #e5eaf0',
          }}
        >
          <span>{patient.name} • Urology &amp; Surgeries</span>
          <span>
            Date: <strong>Dec 21, 2026</strong> &nbsp;|&nbsp; UHID: <strong>{patient.uhid}</strong>
          </span>
        </div>

        <form onSubmit={handleSave}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              gap: 18,
              alignItems: 'start',
            }}
          >
            {/* LEFT SECTION (66%) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Vitals Recorded Today */}
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033', marginBottom: 8 }}>
                  Vitals Recorded Today
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 10,
                  }}
                >
                  <div className="form-field">
                    <label>Blood Pressure</label>
                    <input
                      value={bp}
                      onChange={(e) => {
                        setBp(e.target.value);
                        setIsDirty(true);
                      }}
                    />
                  </div>
                  <div className="form-field">
                    <label>SpO2</label>
                    <input
                      value={spo2}
                      onChange={(e) => {
                        setSpo2(e.target.value);
                        setIsDirty(true);
                      }}
                    />
                  </div>
                  <div className="form-field">
                    <label>Respiratory Rate</label>
                    <input
                      value={respRate}
                      onChange={(e) => {
                        setRespRate(e.target.value);
                        setIsDirty(true);
                      }}
                    />
                  </div>
                  <div className="form-field">
                    <label>Pulse Rate</label>
                    <input
                      value={pulse}
                      onChange={(e) => {
                        setPulse(e.target.value);
                        setIsDirty(true);
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Assessment / Diagnosis */}
              <div className="form-field">
                <label>Assessment / Diagnosis</label>
                <textarea
                  rows={3}
                  value={assessment}
                  onChange={(e) => {
                    setAssessment(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Enter clinical assessment, diagnosis, patient condition, and observations..."
                />
              </div>

              {/* Medications Prescribed Today */}
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033', marginBottom: 8 }}>
                  Medications Prescribed Today
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {medications.map((med, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: 8,
                      }}
                    >
                      <input
                        placeholder="Medicine name"
                        value={med.name}
                        onChange={(e) => updateMed(idx, 'name', e.target.value)}
                        style={{ padding: '7px 10px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                      />
                      <input
                        placeholder="Dosage"
                        value={med.dosage}
                        onChange={(e) => updateMed(idx, 'dosage', e.target.value)}
                        style={{ padding: '7px 10px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                      />
                      <input
                        placeholder="Frequency"
                        value={med.frequency}
                        onChange={(e) => updateMed(idx, 'frequency', e.target.value)}
                        style={{ padding: '7px 10px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                      />
                      <input
                        placeholder="Duration / Instructions"
                        value={med.duration}
                        onChange={(e) => updateMed(idx, 'duration', e.target.value)}
                        style={{ padding: '7px 10px', borderRadius: 10, border: '1px solid #cbd5e1' }}
                      />
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 8,
                  }}
                >
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '5px 12px', fontSize: 12 }}
                    onClick={addMedRow}
                  >
                    <Plus size={13} /> Add medication
                  </button>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12.5,
                      color: '#142033',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={moveToReferral}
                      onChange={(e) => {
                        setMoveToReferral(e.target.checked);
                        setIsDirty(true);
                      }}
                      style={{ accentColor: '#009b90' }}
                    />
                    Move to Referral
                  </label>
                </div>
              </div>

              {/* Advice / Notes */}
              <div className="form-field">
                <label>Advice / Notes</label>
                <textarea
                  rows={2}
                  value={advice}
                  onChange={(e) => {
                    setAdvice(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Enter medical advice, treatment instructions, and precautions..."
                />
              </div>

              {/* Next Visit */}
              <div className="form-field">
                <label>Next Visit</label>
                <input
                  value={nextVisit}
                  onChange={(e) => {
                    setNextVisit(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="e.g. Jan 04, 2027 – Follow-up with Uroflowmetry"
                />
              </div>
            </div>

            {/* RIGHT SECTION (34%) */}
            <div
              style={{
                background: '#f5f7fa',
                border: '1px solid #e5eaf0',
                borderRadius: 16,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033', marginBottom: 8 }}>
                  Laboratory
                </div>
                {LAB_OPTIONS.map((item) => (
                  <label
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 12.5,
                      marginBottom: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedLabs.includes(item)}
                      onChange={() => toggleItem(selectedLabs, setSelectedLabs, item)}
                      style={{ accentColor: '#009b90' }}
                    />
                    {item}
                  </label>
                ))}
              </div>

              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033', marginBottom: 8 }}>
                  Radiology
                </div>
                {RADIOLOGY_OPTIONS.map((item) => (
                  <label
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 12.5,
                      marginBottom: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedRad.includes(item)}
                      onChange={() => toggleItem(selectedRad, setSelectedRad, item)}
                      style={{ accentColor: '#009b90' }}
                    />
                    {item}
                  </label>
                ))}
              </div>

              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033', marginBottom: 8 }}>
                  Vaccine / Prophylaxis
                </div>
                {VACCINE_OPTIONS.map((item) => (
                  <label
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 12.5,
                      marginBottom: 6,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedVac.includes(item)}
                      onChange={() => toggleItem(selectedVac, setSelectedVac, item)}
                      style={{ accentColor: '#009b90' }}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {error && <div className="form-error" style={{ marginTop: 10 }}>{error}</div>}

          {/* Bottom Action Buttons */}
          <div className="modal-footer no-print">
            <button
              type="button"
              className="btn-ghost"
              style={{ background: '#f5f7fa' }}
              onClick={() => window.print()}
            >
              <Printer size={14} /> Print Rx
            </button>
            <button
              type="submit"
              className="btn-primary"
              style={{ background: '#009b90', boxShadow: 'none' }}
            >
              <CheckCircle2 size={14} /> Save to Record
            </button>
          </div>
        </form>

        {/* Hidden A4 Print Area for Print Rx */}
        <div className="print-area" style={{ display: 'none' }}>
          <BloomLifeLogo />
          <h2>{patient.name} ({patient.uhid})</h2>
          <p>Doctor: {appointment?.doctor || 'Dr. Vikram Rao'} | Date: Dec 21, 2026</p>
          <p>Assessment: {assessment || 'Urology Consultation'}</p>
          <p>Advice: {advice}</p>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmDiscard}
        onClose={() => setConfirmDiscard(false)}
        onConfirm={() => {
          setIsDirty(false);
          onClose();
        }}
        title="Discard Unsaved Changes?"
        message="You have unsaved consultation details. Are you sure you want to close without saving?"
        confirmText="Discard"
      />
    </>
  );
}
