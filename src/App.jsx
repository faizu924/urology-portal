import React, { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import PatientRecords from './pages/PatientRecords';
import LabTests from './pages/LabTests';
import Imaging from './pages/Imaging';
import Surgeries from './pages/Surgeries';
import FollowUps from './pages/FollowUps';
import PatientEmr from './pages/PatientEmr';
import {
  initialPatients,
  initialAppointments,
  initialLabTests,
  initialImagingOrders,
  initialSurgeries,
  initialFollowUps,
} from './data/mockData';

function PortalRoutes() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState(initialPatients);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [labTests, setLabTests] = useState(initialLabTests);
  const [imagingOrders, setImagingOrders] = useState(initialImagingOrders);
  const [surgeries, setSurgeries] = useState(initialSurgeries);
  const [followUps, setFollowUps] = useState(initialFollowUps);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const handleQuickAction = (action) => {
    if (action === 'add-patient') navigate('/patients');
    else if (action === 'order-test') navigate('/lab-tests');
    else if (action === 'schedule-surgery') navigate('/surgeries');
  };

  return (
    <MainLayout
      toasts={toasts}
      onAlertClick={() => addToast('1 Critical Alert: Ramesh K – Raised serum creatinine (2.1 mg/dL)')}
    >
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              appointments={appointments}
              surgeries={surgeries}
              patients={patients}
              labTests={labTests}
              onQuickAction={handleQuickAction}
            />
          }
        />
        <Route
          path="/appointments"
          element={
            <Appointments
              appointments={appointments}
              setAppointments={setAppointments}
              patients={patients}
              addToast={addToast}
            />
          }
        />
        <Route
          path="/patients"
          element={
            <PatientRecords
              patients={patients}
              setPatients={setPatients}
              addToast={addToast}
            />
          }
        />
        <Route
          path="/lab-tests"
          element={
            <LabTests
              labTests={labTests}
              setLabTests={setLabTests}
              patients={patients}
              addToast={addToast}
            />
          }
        />
        <Route
          path="/imaging"
          element={
            <Imaging
              imagingOrders={imagingOrders}
              setImagingOrders={setImagingOrders}
              patients={patients}
              addToast={addToast}
            />
          }
        />
        <Route
          path="/surgeries"
          element={
            <Surgeries
              surgeries={surgeries}
              setSurgeries={setSurgeries}
              patients={patients}
              addToast={addToast}
            />
          }
        />
        <Route
          path="/follow-ups"
          element={
            <FollowUps
              followUps={followUps}
              setFollowUps={setFollowUps}
              patients={patients}
              addToast={addToast}
            />
          }
        />
        <Route
          path="/emr/:uhid"
          element={<PatientEmr appointments={appointments} addToast={addToast} />}
        />
      </Routes>
    </MainLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortalRoutes />
    </BrowserRouter>
  );
}
