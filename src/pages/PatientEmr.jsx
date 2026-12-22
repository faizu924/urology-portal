import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  FlaskConical,
  Pill,
  CalendarDays,
  MessageSquare,
  Send,
  AlertTriangle,
  Plus,
  FileText,
  ScanLine,
} from 'lucide-react';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import LabTestModal from '../components/LabTestModal';
import PrescriptionModal from '../components/PrescriptionModal';
import HigherAlertsModal from '../components/HigherAlertsModal';
import VisitSummaryModal from '../components/VisitSummaryModal';
import TodayConsultationCard from '../components/TodayConsultationCard';
import TodayConsultationModal from '../components/TodayConsultationModal';
import VitalsCard from '../components/VitalsCard';
import VitalDetailsModal from '../components/VitalDetailsModal';
import { getEmrForPatient } from '../data/emrData';

export default function PatientEmr({ appointments, addToast }) {
  const { uhid } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const appointment = useMemo(() => {
    return (
      location.state?.appointment ||
      appointments.find((a) => a.uhid === uhid) ||
      appointments[0]
    );
  }, [location.state, appointments, uhid]);

  const baseEmr = useMemo(() => getEmrForPatient(uhid, appointment), [uhid, appointment]);

  const [vitals, setVitals] = useState(baseEmr.vitals);
  const [previousVitals, setPreviousVitals] = useState(null);
  const [prescriptions, setPrescriptions] = useState(baseEmr.prescriptions);
  const [visitSummary, setVisitSummary] = useState(baseEmr.visitSummary);
  const [nextAppointment, setNextAppointment] = useState(baseEmr.nextAppointment);

  const [alerts, setAlerts] = useState(baseEmr.alerts);
  const [selectedLabTest, setSelectedLabTest] = useState(null);
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [addAlertOpen, setAddAlertOpen] = useState(false);
  const [visitSummaryOpen, setVisitSummaryOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [vitalDetailsOpen, setVitalDetailsOpen] = useState(false);

  const [msgInput, setMsgInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Nurse Station', text: 'Vitals updated for today.' },
  ]);

  const [alertForm, setAlertForm] = useState({
    title: '',
    priority: 'High',
    description: '',
    clinicalSignificance: '',
    recommendedActions: '',
  });
  const [alertErrors, setAlertErrors] = useState({});

  const handleSaveAlert = (e) => {
    e.preventDefault();
    const errs = {};
    if (!alertForm.title.trim()) errs.title = 'Alert title is required';
    if (!alertForm.description.trim()) errs.description = 'Description is required';
    if (Object.keys(errs).length) {
      setAlertErrors(errs);
      return;
    }
    const newAlert = {
      id: `ALT-${Date.now()}`,
      title: alertForm.title,
      priority: alertForm.priority,
      description: alertForm.description,
      detectedAt: 'Dec 21, 2026 • Just now',
      clinicalSignificance:
        alertForm.clinicalSignificance || 'Requires clinical review by attending urologist.',
      recommendedActions: alertForm.recommendedActions
        ? alertForm.recommendedActions.split('\n').filter(Boolean)
        : ['Monitor patient closely'],
    };
    setAlerts((prev) => [newAlert, ...prev]);
    addToast('Higher alert added');
    setAddAlertOpen(false);
    setAlertForm({
      title: '',
      priority: 'High',
      description: '',
      clinicalSignificance: '',
      recommendedActions: '',
    });
  };

  const handleSaveConsultation = (data) => {
    setPreviousVitals(vitals);
    setVitals((prev) => ({
      ...prev,
      bp: data.vitals.bp,
      spo2: data.vitals.spo2,
      pulse: data.vitals.pulse,
      respRate: data.vitals.respRate,
      recordedDate: 'Dec 21, 2026',
    }));
    if (data.medications.length > 0) {
      setPrescriptions((prev) => ({
        previous: prev.present,
        present: {
          ...prev.present,
          date: 'Dec 21, 2026',
          advice: data.advice || prev.present.advice,
          medicines: data.medications.map((m) => ({
            name: m.name,
            description: 'Prescribed during today consultation',
            dosage: m.dosage || '1 Tablet',
            frequency: m.frequency || '1 - 0 - 1',
            duration: m.duration || '7 Days',
            instructions: 'As directed',
          })),
        },
      }));
    }
    if (data.assessment) {
      setVisitSummary((prev) => ({
        ...prev,
        summaryText: data.assessment,
        history: [
          {
            id: `VH-${Date.now()}`,
            title: appointment?.reason || 'Today Consultation',
            description: data.assessment,
            date: 'Dec 21, 2026',
          },
          ...prev.history,
        ],
      }));
    }
    if (data.nextVisit) {
      setNextAppointment(data.nextVisit);
    }
    addToast('Consultation saved to patient EMR');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), sender: 'Dr. Vikram Rao', text: msgInput }]);
    setMsgInput('');
  };

  return (
    <div>
      {/* Back Navigation + Patient Information Header */}
      <div className="emr-header-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => navigate('/appointments')}
          >
            <ArrowLeft size={15} /> Back to Appointments
          </button>

          <div className="patient-cell">
            <PatientAvatar name={baseEmr.name} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#142033' }}>{baseEmr.name}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>
                {baseEmr.age} Y • {baseEmr.gender} • UHID: <strong>{baseEmr.uhid}</strong> • Blood Group:{' '}
                <strong style={{ color: '#009b90' }}>{baseEmr.bloodGroup}</strong>
              </div>
            </div>
          </div>
        </div>

        <span className="badge badge--blue">Urology &amp; Surgeries EMR</span>
      </div>

      {/* 3-Column EMR Layout */}
      <div className="emr-grid">
        {/* LEFT COLUMN */}
        <div className="emr-col">
          {/* Vitals – Today (Clickable) */}
          <VitalsCard vitals={vitals} onOpenModal={() => setVitalDetailsOpen(true)} />

          {/* Laboratory */}
          <section className="emr-section-card">
            <h2 className="emr-section-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <FlaskConical size={16} color="#00a6df" /> Laboratory
              </span>
            </h2>
            {baseEmr.labTests.map((test) => (
              <button
                key={test.id}
                type="button"
                className="emr-clickable-item"
                onClick={() => setSelectedLabTest(test)}
              >
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033' }}>{test.name}</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>{test.summary}</div>
              </button>
            ))}
          </section>

          {/* Prescription */}
          <section className="emr-section-card">
            <h2 className="emr-section-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Pill size={16} color="#009b90" /> Prescription
              </span>
            </h2>
            {prescriptions.present.medicines.map((med) => (
              <button
                key={med.name}
                type="button"
                className="emr-clickable-item"
                onClick={() => setRxModalOpen(true)}
              >
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033' }}>{med.name}</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>
                  {med.dosage} • {med.frequency} • {med.duration}
                </div>
              </button>
            ))}
          </section>
        </div>

        {/* MIDDLE COLUMN */}
        <div className="emr-col">
          {/* Today Consultation Form */}
          <TodayConsultationCard
            patient={baseEmr}
            appointment={appointment}
            onOpenModal={() => setConsultModalOpen(true)}
          />

          {/* Consultation Timeline */}
          <section className="emr-section-card">
            <h2 className="emr-section-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <CalendarDays size={16} color="#00a6df" /> Consultation Timeline
              </span>
            </h2>
            <div className="timeline-scroll">
              {baseEmr.timeline.map((item, idx) => (
                <div key={idx} className="timeline-card">
                  <div style={{ fontSize: 11, color: '#64748b' }}>{item.date}</div>
                  <div style={{ fontWeight: 700, fontSize: 12.5, color: '#142033', margin: '3px 0' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#64748b', marginBottom: 6 }}>{item.desc}</div>
                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          </section>

          {/* Summary Stats */}
          <div className="emr-stats-grid">
            <div className="emr-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700, color: '#142033' }}>{baseEmr.stats.totalVisits}</div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>Total Visits</div>
            </div>
            <div className="emr-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700, color: '#142033' }}>{baseEmr.stats.consultations}</div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>Doctor Consultations</div>
            </div>
            <div className="emr-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700, color: '#142033' }}>{baseEmr.stats.labTests}</div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>Lab Tests</div>
            </div>
            <div className="emr-stat-box">
              <div style={{ fontSize: 18, fontWeight: 700, color: '#142033' }}>{baseEmr.stats.reportsReviewed}</div>
              <div style={{ fontSize: 11.5, color: '#64748b' }}>Reports Reviewed</div>
            </div>
          </div>

          {/* Next Appointment & Messenger */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <section className="emr-section-card" style={{ background: '#e8faf4', borderColor: '#a7f3d0' }}>
              <h2 className="emr-section-title" style={{ marginBottom: 6 }}>
                Next Appointment
              </h2>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#0f766e' }}>
                {nextAppointment}
              </div>
            </section>

            <section className="emr-section-card">
              <h2 className="emr-section-title" style={{ marginBottom: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MessageSquare size={15} color="#00a6df" /> Messenger
                </span>
              </h2>
              <div style={{ maxHeight: 74, overflowY: 'auto', fontSize: 12, marginBottom: 8 }}>
                {messages.map((m) => (
                  <div key={m.id} style={{ marginBottom: 4 }}>
                    <strong>{m.sender}:</strong> {m.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: 6 }}>
                <input
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder="Type clinical note..."
                  style={{
                    flex: 1,
                    padding: '6px 10px',
                    borderRadius: 999,
                    border: '1px solid #e5eaf0',
                    fontSize: 12,
                    outline: 'none',
                  }}
                />
                <button type="submit" className="icon-btn" aria-label="Send message">
                  <Send size={13} />
                </button>
              </form>
            </section>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="emr-col">
          {/* Higher Alerts */}
          <section className="emr-section-card">
            <h2 className="emr-section-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <AlertTriangle size={16} color="#dc2626" /> Higher Alerts
              </span>
              <button
                type="button"
                className="btn-mint"
                style={{ padding: '4px 10px', fontSize: 11.5 }}
                onClick={() => setAddAlertOpen(true)}
              >
                <Plus size={13} /> Add Alert
              </button>
            </h2>
            {alerts.map((al) => (
              <button
                key={al.id}
                type="button"
                className="emr-clickable-item"
                style={{ background: '#fef2f2', borderColor: '#fecaca' }}
                onClick={() => setSelectedAlert(al)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13, color: '#b91c1c' }}>
                  <AlertTriangle size={14} /> {al.title}
                </div>
                <div style={{ fontSize: 11.5, color: '#4b5563', marginTop: 3 }}>
                  {al.description}
                </div>
              </button>
            ))}
          </section>

          {/* Visit Summary */}
          <section className="emr-section-card">
            <h2 className="emr-section-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <FileText size={16} color="#00a6df" /> Visit Summary
              </span>
            </h2>
            <p style={{ margin: '0 0 12px', fontSize: 12.5, color: '#64748b' }}>
              {visitSummary.summaryText}
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => setVisitSummaryOpen(true)}
            >
              View Details
            </button>
          </section>

          {/* Radiology */}
          <section className="emr-section-card">
            <h2 className="emr-section-title">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <ScanLine size={16} color="#009b90" /> Radiology
              </span>
            </h2>
            {baseEmr.radiology.map((rad) => (
              <div
                key={rad.id}
                style={{
                  padding: 10,
                  borderRadius: 12,
                  background: '#f5f7fa',
                  border: '1px solid #e5eaf0',
                  marginBottom: 8,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 13, color: '#142033' }}>{rad.name}</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>{rad.impression}</div>
              </div>
            ))}
          </section>
        </div>
      </div>

      {/* Modals */}
      <LabTestModal
        isOpen={Boolean(selectedLabTest)}
        onClose={() => setSelectedLabTest(null)}
        patient={baseEmr}
        labTest={selectedLabTest}
      />

      <PrescriptionModal
        isOpen={rxModalOpen}
        onClose={() => setRxModalOpen(false)}
        patient={baseEmr}
        prescriptions={prescriptions}
      />

      <HigherAlertsModal
        isOpen={Boolean(selectedAlert)}
        onClose={() => setSelectedAlert(null)}
        patient={baseEmr}
        alert={selectedAlert}
      />

      <VisitSummaryModal
        isOpen={visitSummaryOpen}
        onClose={() => setVisitSummaryOpen(false)}
        patient={baseEmr}
        visitSummary={visitSummary}
      />

      <TodayConsultationModal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        patient={baseEmr}
        appointment={appointment}
        vitals={vitals}
        onSaveConsultation={handleSaveConsultation}
      />

      <VitalDetailsModal
        isOpen={vitalDetailsOpen}
        onClose={() => setVitalDetailsOpen(false)}
        patient={baseEmr}
        presentVitals={vitals}
        previousVitals={previousVitals}
      />

      {/* Add Alert Modal */}
      <Modal
        isOpen={addAlertOpen}
        onClose={() => setAddAlertOpen(false)}
        title="Add Higher Alert"
      >
        <form onSubmit={handleSaveAlert}>
          <div className="form-grid">
            <div className="form-field">
              <label>Alert Title</label>
              <input
                value={alertForm.title}
                onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                placeholder="e.g. Elevated Serum Creatinine"
              />
              {alertErrors.title && <span className="form-error">{alertErrors.title}</span>}
            </div>
            <div className="form-field">
              <label>Priority</label>
              <select
                value={alertForm.priority}
                onChange={(e) => setAlertForm({ ...alertForm, priority: e.target.value })}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="form-field form-field--full">
              <label>Alert Description</label>
              <input
                value={alertForm.description}
                onChange={(e) => setAlertForm({ ...alertForm, description: e.target.value })}
              />
              {alertErrors.description && (
                <span className="form-error">{alertErrors.description}</span>
              )}
            </div>
            <div className="form-field form-field--full">
              <label>Clinical Significance</label>
              <textarea
                rows={2}
                value={alertForm.clinicalSignificance}
                onChange={(e) =>
                  setAlertForm({ ...alertForm, clinicalSignificance: e.target.value })
                }
              />
            </div>
            <div className="form-field form-field--full">
              <label>Recommended Actions (one per line)</label>
              <textarea
                rows={2}
                value={alertForm.recommendedActions}
                onChange={(e) =>
                  setAlertForm({ ...alertForm, recommendedActions: e.target.value })
                }
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setAddAlertOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Alert
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
