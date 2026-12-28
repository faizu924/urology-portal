import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Stethoscope,
  Scissors,
  BedDouble,
  FileWarning,
  CalendarDays,
  AlertTriangle,
  UserPlus,
  FlaskConical,
  CalendarPlus,
  ClipboardList,
  ArrowRight,
  User,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import PatientAvatar from '../components/PatientAvatar';
import StatusBadge from '../components/StatusBadge';
import { clinicalAlerts } from '../data/mockData';

const OVERVIEW_DATA = [
  { name: 'OPD', value: 146, color: '#38bdf8' },
  { name: 'IPD', value: 18, color: '#f472b6' },
  { name: 'Pre-Op', value: 12, color: '#a78bfa' },
  { name: 'Post-Op', value: 20, color: '#34d399' },
];

export default function Dashboard({
  appointments,
  surgeries,
  patients,
  labTests,
  onQuickAction,
}) {
  const navigate = useNavigate();

  const kpis = [
    {
      label: "Today's Appointments",
      value: appointments.length + 22,
      trend: '+4',
      icon: Users,
      iconBg: '#e0f2fe',
      iconColor: '#0284c7',
    },
    {
      label: 'Urology Cases',
      value: 14,
      icon: Stethoscope,
      iconBg: '#fce7f3',
      iconColor: '#db2777',
    },
    {
      label: 'Surgeries Today',
      value: `0${surgeries.length}`,
      icon: Scissors,
      iconBg: '#f3e8ff',
      iconColor: '#7e22ce',
    },
    {
      label: 'Inpatients',
      value: 18,
      icon: BedDouble,
      iconBg: '#dcfce7',
      iconColor: '#059669',
    },
    {
      label: 'Pending Reports',
      value: `0${labTests.filter((t) => t.status !== 'Completed').length + 4}`,
      icon: FileWarning,
      iconBg: '#ffe4e6',
      iconColor: '#e11d48',
    },
  ];

  return (
    <div>
      {/* Top Greeting & Current/Next Patient Strip */}
      <div className="dash-top-row">
        <div>
          <div className="dash-date">Mon, Dec 21, 2026 &nbsp;|&nbsp; 10:05 AM</div>
          <h1 className="dash-greeting">Good Morning, Dr. Vikram Rao</h1>
          <div className="dash-dept">Urology &amp; Surgeries</div>
        </div>

        <div className="patient-status-strip">
          <div className="strip-item">
            <span className="kpi-icon" style={{ width: 32, height: 32, background: '#e0f2fe', color: '#0284c7' }}>
              <User size={15} />
            </span>
            <div>
              <div style={{ fontSize: 11.5, color: '#0284c7', fontWeight: 600 }}>Current Patient :</div>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>Arun Kumar (42 Y)</div>
              <div style={{ fontSize: 11, color: '#6b7280' }}>Urinary Symptoms Review</div>
            </div>
          </div>

          <div className="strip-divider" />

          <div className="strip-item">
            <span className="kpi-icon" style={{ width: 32, height: 32, background: '#fce7f3', color: '#db2777' }}>
              <Scissors size={15} />
            </span>
            <div>
              <div style={{ fontSize: 11.5, color: '#db2777', fontWeight: 600 }}>Next Patient :</div>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>Suresh R (55 Y)</div>
              <div style={{ fontSize: 11, color: '#6b7280' }}>Post-Op Follow-up</div>
            </div>
          </div>

          <div className="strip-divider" />

          <div className="strip-item">
            <span className="kpi-icon" style={{ width: 32, height: 32, background: '#e0f2fe', color: '#0284c7' }}>
              <BedDouble size={15} />
            </span>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>
              Waiting Patients : <strong style={{ fontSize: 15 }}>18</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="kpi-grid">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="kpi-card">
              <div className="kpi-icon" style={{ background: kpi.iconBg, color: kpi.iconColor }}>
                <Icon size={20} />
              </div>
              <div>
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-value-row">
                  <span className="kpi-value">{kpi.value}</span>
                  {kpi.trend && (
                    <span className="badge badge--green" style={{ padding: '2px 7px', fontSize: 11 }}>
                      ↑ {kpi.trend.replace('+', '')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle 3-Column Grid */}
      <div className="dash-mid-grid">
        {/* Today's Urology Appointments */}
        <div className="panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <CalendarDays size={16} color="#0284c7" />
              Today&apos;s Urology Appointments
            </h2>
            <button type="button" className="view-all-link" onClick={() => navigate('/appointments')}>
              View All <ArrowRight size={13} />
            </button>
          </div>
          <div className="table-scroll">
            <table className="data-table" style={{ minWidth: 460 }}>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Patient</th>
                  <th>Age</th>
                  <th>Reason / Visit Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.slice(0, 4).map((apt) => (
                  <tr key={apt.id}>
                    <td style={{ whiteSpace: 'nowrap', fontWeight: 500 }}>{apt.time}</td>
                    <td>
                      <div className="patient-cell">
                        <PatientAvatar name={apt.patientName} />
                        <span>{apt.patientName}</span>
                      </div>
                    </td>
                    <td>{apt.age} Y</td>
                    <td>{apt.reason}</td>
                    <td>
                      <StatusBadge status={apt.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Surgery Schedule */}
        <div className="panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <Scissors size={16} color="#7e22ce" />
              Today&apos;s Surgery Schedule
            </h2>
            <button type="button" className="view-all-link" onClick={() => navigate('/surgeries')}>
              View All <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {surgeries.slice(0, 3).map((surg) => (
              <div
                key={surg.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1px solid rgba(226,232,240,0.8)',
                  background: '#fafafa',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{surg.procedure}</div>
                  <div style={{ fontSize: 11.5, color: '#6b7280', marginTop: 2 }}>
                    {surg.time} – {surg.otRoom}
                  </div>
                </div>
                <StatusBadge status={surg.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Patient Overview Donut */}
        <div className="panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <Users size={16} color="#0d9488" />
              Patient Overview
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 130, height: 130, position: 'relative', flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={OVERVIEW_DATA}
                    dataKey="value"
                    innerRadius={38}
                    outerRadius={58}
                    paddingAngle={2}
                  >
                    {OVERVIEW_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 700 }}>{patients.length + 320}</span>
                <span style={{ fontSize: 10.5, color: '#6b7280' }}>Patients</span>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {OVERVIEW_DATA.map((item) => (
                <div
                  key={item.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 12.5,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#374151' }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: item.color,
                      }}
                    />
                    {item.name}
                  </span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Grid */}
      <div className="dash-bottom-grid">
        {/* Clinical Alerts */}
        <div className="panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <AlertTriangle size={16} color="#db2777" />
              Clinical Alerts
            </h2>
            <button type="button" className="view-all-link" onClick={() => navigate('/lab-tests')}>
              View All <ArrowRight size={13} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {clinicalAlerts.map((alert) => (
              <div
                key={alert.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: alert.severity === 'critical' ? '#fdf2f8' : '#fffbeb',
                  border: `1px solid ${alert.severity === 'critical' ? '#fbcfe8' : '#fde68a'}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <AlertTriangle
                    size={18}
                    color={alert.severity === 'critical' ? '#db2777' : '#d97706'}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{alert.patientName}</div>
                    <div style={{ fontSize: 12, color: '#4b5563' }}>{alert.message}</div>
                  </div>
                </div>
                <span style={{ fontSize: 11.5, color: '#6b7280', whiteSpace: 'nowrap' }}>
                  {alert.timeAgo}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="panel-card">
          <div className="panel-header">
            <h2 className="panel-title">
              <ClipboardList size={16} color="#0d9488" />
              Quick Actions
            </h2>
          </div>
          <div className="quick-actions-grid">
            <button
              type="button"
              className="quick-action-tile"
              style={{ background: '#eff6ff' }}
              onClick={() => onQuickAction('add-patient')}
            >
              <UserPlus size={22} color="#0284c7" />
              <span>Add Patient</span>
            </button>
            <button
              type="button"
              className="quick-action-tile"
              style={{ background: '#f5f3ff' }}
              onClick={() => onQuickAction('order-test')}
            >
              <FlaskConical size={22} color="#7e22ce" />
              <span>Order Test</span>
            </button>
            <button
              type="button"
              className="quick-action-tile"
              style={{ background: '#fdf2f8' }}
              onClick={() => onQuickAction('schedule-surgery')}
            >
              <CalendarPlus size={22} color="#db2777" />
              <span>Schedule Surgery</span>
            </button>
            <button
              type="button"
              className="quick-action-tile"
              style={{ background: '#ecfdf5' }}
              onClick={() => navigate('/patients')}
            >
              <BedDouble size={22} color="#059669" />
              <span>Ward Rounds</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
