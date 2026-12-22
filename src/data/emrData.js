export const emrRecordsByUhid = {
  BLH240981: {
    uhid: 'BLH240981',
    name: 'Arun Kumar',
    age: 42,
    gender: 'Male',
    bloodGroup: 'O+',
    vitals: {
      bp: '128/82 mmHg',
      pulse: '76 bpm',
      weight: '74 kg',
      temperature: '98.4 °F',
      bmi: '24.2 kg/m²',
      spo2: '98%',
      recordedDate: 'Dec 21, 2026',
    },
    labTests: [
      {
        id: 'LT-06321',
        name: 'Urine Routine & Culture',
        department: 'Clinical Microbiology & Urology Lab',
        reportDate: 'Dec 21, 2026',
        summary: 'No growth after 48h • Pus cells 2-4/HPF',
        presentParameters: [
          { name: 'Urine pH', value: '6.0', unit: '', range: '5.0 – 7.5', status: 'Normal' },
          { name: 'Specific Gravity', value: '1.018', unit: '', range: '1.005 – 1.030', status: 'Normal' },
          { name: 'Pus Cells', value: '2-4', unit: '/HPF', range: '0 – 5 /HPF', status: 'Normal' },
          { name: 'RBCs', value: '1-2', unit: '/HPF', range: '0 – 2 /HPF', status: 'Normal' },
          { name: 'Nitrites', value: 'Negative', unit: '', range: 'Negative', status: 'Normal' },
          { name: 'Culture Growth', value: 'No Growth', unit: '48 hrs', range: 'No Growth', status: 'Normal' },
        ],
        previousParameters: [
          { name: 'Urine pH', value: '6.5', unit: '', range: '5.0 – 7.5', status: 'Normal' },
          { name: 'Specific Gravity', value: '1.022', unit: '', range: '1.005 – 1.030', status: 'Normal' },
          { name: 'Pus Cells', value: '10-12', unit: '/HPF', range: '0 – 5 /HPF', status: 'Abnormal' },
          { name: 'RBCs', value: '3-4', unit: '/HPF', range: '0 – 2 /HPF', status: 'Abnormal' },
          { name: 'Nitrites', value: 'Positive', unit: '', range: 'Negative', status: 'Abnormal' },
          { name: 'Culture Growth', value: 'E. coli >10^5', unit: 'CFU/mL', range: 'No Growth', status: 'Abnormal' },
        ],
      },
      {
        id: 'LT-06310',
        name: 'Serum PSA & RFT Panel',
        department: 'Clinical Biochemistry',
        reportDate: 'Dec 19, 2026',
        summary: 'PSA 2.1 ng/mL • Creatinine 1.0 mg/dL',
        presentParameters: [
          { name: 'Total PSA', value: '2.1', unit: 'ng/mL', range: '0.0 – 4.0', status: 'Normal' },
          { name: 'Serum Creatinine', value: '1.0', unit: 'mg/dL', range: '0.7 – 1.3', status: 'Normal' },
          { name: 'Blood Urea Nitrogen', value: '14', unit: 'mg/dL', range: '7 – 20', status: 'Normal' },
          { name: 'Serum Sodium', value: '140', unit: 'mEq/L', range: '136 – 145', status: 'Normal' },
        ],
        previousParameters: [
          { name: 'Total PSA', value: '2.3', unit: 'ng/mL', range: '0.0 – 4.0', status: 'Normal' },
          { name: 'Serum Creatinine', value: '1.1', unit: 'mg/dL', range: '0.7 – 1.3', status: 'Normal' },
          { name: 'Blood Urea Nitrogen', value: '16', unit: 'mg/dL', range: '7 – 20', status: 'Normal' },
          { name: 'Serum Sodium', value: '139', unit: 'mEq/L', range: '136 – 145', status: 'Normal' },
        ],
      },
    ],
    prescriptions: {
      present: {
        id: 'RX-2026-881',
        date: 'Dec 21, 2026',
        doctor: 'Dr. Vikram Rao',
        department: 'Urology & Surgeries',
        advice: 'Drink 2.5–3L water daily. Avoid caffeine and late-evening fluids. Follow up with Uroflowmetry in 2 weeks.',
        medicines: [
          {
            name: 'Tamsulosin 0.4 mg',
            description: 'Alpha-1A adrenergic blocker for BPH',
            dosage: '1 Capsule',
            frequency: '0 - 0 - 1 (Night)',
            duration: '30 Days',
            instructions: 'Take 30 mins after dinner',
          },
          {
            name: 'Solifenacin 5 mg',
            description: 'Antimuscarinic for urinary frequency',
            dosage: '1 Tablet',
            frequency: '1 - 0 - 0 (Morning)',
            duration: '15 Days',
            instructions: 'After breakfast',
          },
        ],
      },
      previous: {
        id: 'RX-2026-740',
        date: 'Nov 28, 2026',
        doctor: 'Dr. Vikram Rao',
        department: 'Urology & Surgeries',
        advice: 'Complete full 5-day antibiotic course. Maintain hydration.',
        medicines: [
          {
            name: 'Nitrofurantoin 100 mg',
            description: 'Urinary tract antibacterial',
            dosage: '1 Capsule',
            frequency: '1 - 0 - 1 (Morning, Night)',
            duration: '5 Days',
            instructions: 'Take with food',
          },
        ],
      },
    },
    alerts: [
      {
        id: 'ALT-881',
        title: 'Moderate Lower Urinary Tract Symptoms',
        priority: 'Medium',
        description: 'IPSS Score 18 with nocturia x3/night and PVRU 65 mL.',
        detectedAt: 'Dec 21, 2026 • 09:05 AM',
        clinicalSignificance: 'Indicates moderate bladder outlet obstruction secondary to benign prostatic enlargement (44 cc).',
        recommendedActions: [
          'Continue Tamsulosin 0.4 mg OD at bedtime',
          'Schedule Uroflowmetry at next visit',
          'Monitor post-void residual urine',
        ],
      },
    ],
    visitSummary: {
      visitDate: 'Dec 21, 2026',
      visitType: 'Consultation',
      doctor: 'Dr. Vikram Rao',
      department: 'Urology & Surgeries',
      summaryText: '42M with BPH & LUTS. Urine culture sterile. Continuing alpha-blocker therapy with lifestyle advice.',
      clinicalContext: 'Demonstration data: Patient presents with progressive nocturia and weak stream. Ultrasound HBS shows 44 cc prostate and 65 mL PVRU. No hydronephrosis.',
      history: [
        {
          id: 'VH-1',
          title: 'Urinary Symptoms & BPH Review',
          description: 'Urine culture negative. Continued Tamsulosin 0.4 mg OD; added Solifenacin 5 mg.',
          date: 'Dec 21, 2026',
        },
        {
          id: 'VH-2',
          title: 'Initial Urology Consultation',
          description: 'Evaluated for nocturia and dysuria. Ordered Ultrasound HBS, PSA, and Urine Culture.',
          date: 'Nov 28, 2026',
        },
      ],
    },
    radiology: [
      {
        id: 'IMG-7301',
        name: 'Ultrasound HBS (KUB)',
        impression: 'Prostate 44 cc, PVRU 65 mL. Bilateral kidneys normal.',
      },
    ],
    timeline: [
      { date: 'Nov 28, 2026', title: 'Initial Consultation', desc: 'LUTS & nocturia evaluation', status: 'Completed' },
      { date: 'Dec 05, 2026', title: 'Follow-up', desc: 'Symptom check & IPSS 18', status: 'Completed' },
      { date: 'Dec 19, 2026', title: 'Lab Test', desc: 'PSA & Urine Culture', status: 'Completed' },
      { date: 'Dec 21, 2026', title: 'Report Review', desc: 'Culture sterile, PSA 2.1', status: 'Completed' },
      { date: 'Dec 21, 2026', title: 'Treatment Plan', desc: 'Tamsulosin + Solifenacin', status: 'In Progress' },
      { date: 'Jan 04, 2027', title: 'Next Appointment', desc: 'Uroflowmetry review', status: 'Scheduled' },
    ],
    stats: { totalVisits: 4, consultations: 3, labTests: 4, reportsReviewed: 4 },
    nextAppointment: 'Jan 04, 2027 • 10:00 AM (Uroflowmetry Review)',
  },
  BLH240982: {
    uhid: 'BLH240982',
    name: 'Suresh R',
    age: 56,
    gender: 'Male',
    bloodGroup: 'A+',
    vitals: {
      bp: '132/84 mmHg',
      pulse: '80 bpm',
      weight: '78 kg',
      temperature: '98.6 °F',
      bmi: '25.4 kg/m²',
      spo2: '97%',
      recordedDate: 'Dec 21, 2026',
    },
    labTests: [
      {
        id: 'LT-06322',
        name: 'Serum Creatinine, BUN, Electrolytes',
        department: 'Clinical Biochemistry',
        reportDate: 'Dec 21, 2026',
        summary: 'Creatinine 1.2 mg/dL • Na+ 138 mEq/L',
        presentParameters: [
          { name: 'Serum Creatinine', value: '1.2', unit: 'mg/dL', range: '0.7 – 1.3', status: 'Normal' },
          { name: 'Blood Urea Nitrogen', value: '18', unit: 'mg/dL', range: '7 – 20', status: 'Normal' },
          { name: 'Serum Sodium', value: '138', unit: 'mEq/L', range: '136 – 145', status: 'Normal' },
          { name: 'Serum Potassium', value: '4.3', unit: 'mEq/L', range: '3.5 – 5.1', status: 'Normal' },
        ],
        previousParameters: [
          { name: 'Serum Creatinine', value: '1.4', unit: 'mg/dL', range: '0.7 – 1.3', status: 'Abnormal' },
          { name: 'Blood Urea Nitrogen', value: '22', unit: 'mg/dL', range: '7 – 20', status: 'Abnormal' },
          { name: 'Serum Sodium', value: '135', unit: 'mEq/L', range: '136 – 145', status: 'Abnormal' },
          { name: 'Serum Potassium', value: '4.5', unit: 'mEq/L', range: '3.5 – 5.1', status: 'Normal' },
        ],
      },
    ],
    prescriptions: {
      present: {
        id: 'RX-2026-885',
        date: 'Dec 21, 2026',
        doctor: 'Dr. Vikram Rao',
        department: 'Urology & Surgeries',
        advice: 'Avoid straining or heavy lifting for 4 weeks post-TURP. Report immediately if fever or clots occur.',
        medicines: [
          {
            name: 'Cefixime 200 mg',
            description: 'Post-operative antibiotic prophylaxis',
            dosage: '1 Tablet',
            frequency: '1 - 0 - 1 (Morning, Night)',
            duration: '7 Days',
            instructions: 'After meals',
          },
          {
            name: 'Paracetamol 650 mg',
            description: 'Analgesic / Antipyretic',
            dosage: '1 Tablet',
            frequency: 'As Needed',
            duration: '5 Days',
            instructions: 'For pain or fever > 100°F',
          },
        ],
      },
      previous: {
        id: 'RX-2026-812',
        date: 'Dec 16, 2026',
        doctor: 'Dr. Vikram Rao',
        department: 'Urology & Surgeries',
        advice: 'Pre-operative bowel preparation and NPO from midnight.',
        medicines: [
          {
            name: 'Tamsulosin 0.4 mg',
            description: 'Alpha-blocker',
            dosage: '1 Capsule',
            frequency: '0 - 0 - 1 (Night)',
            duration: '5 Days',
            instructions: 'Stop on morning of surgery',
          },
        ],
      },
    },
    alerts: [
      {
        id: 'ALT-882',
        title: 'Post-Op TURP Monitoring',
        priority: 'High',
        description: 'Day 5 post-TURP: Monitor urine output, color, and vitals.',
        detectedAt: 'Dec 21, 2026 • 08:30 AM',
        clinicalSignificance: 'Post-TURP patients require close monitoring for secondary hemorrhage, clot retention, and TUR syndrome.',
        recommendedActions: [
          'Monitor hourly urine output and clarity',
          'Encourage oral hydration 2.5L/day',
          'Check hemoglobin if hematuria increases',
        ],
      },
    ],
    visitSummary: {
      visitDate: 'Dec 21, 2026',
      visitType: 'Post-Op',
      doctor: 'Dr. Vikram Rao',
      department: 'Urology & Surgeries',
      summaryText: 'Day 5 post-TURP review. Urine clear, voiding well post-catheter removal.',
      clinicalContext: 'Demonstration data: 56M recovering smoothly after monopolar TURP. Renal function normalized.',
      history: [
        {
          id: 'VH-201',
          title: 'Post-Op Review (TURP)',
          description: 'Urine clear, vitals stable, catheter removed.',
          date: 'Dec 21, 2026',
        },
        {
          id: 'VH-202',
          title: 'TURP Procedure',
          description: 'Uncomplicated transurethral resection of prostate.',
          date: 'Dec 16, 2026',
        },
      ],
    },
    radiology: [
      {
        id: 'IMG-7302',
        name: 'CT KUB (Stone Evaluation)',
        impression: 'In Progress – Awaiting radiologist sign-off.',
      },
    ],
    timeline: [
      { date: 'Dec 10, 2026', title: 'Initial Consultation', desc: 'AUR & BPH assessment', status: 'Completed' },
      { date: 'Dec 16, 2026', title: 'Follow-up', desc: 'TURP Surgery completed', status: 'Completed' },
      { date: 'Dec 20, 2026', title: 'Lab Test', desc: 'Post-op RFT & Electrolytes', status: 'Completed' },
      { date: 'Dec 21, 2026', title: 'Report Review', desc: 'Creatinine 1.2 mg/dL', status: 'Completed' },
      { date: 'Dec 21, 2026', title: 'Treatment Plan', desc: 'Oral antibiotics & hydration', status: 'In Progress' },
      { date: 'Dec 28, 2026', title: 'Next Appointment', desc: '2-week post-op check', status: 'Scheduled' },
    ],
    stats: { totalVisits: 5, consultations: 4, labTests: 3, reportsReviewed: 3 },
    nextAppointment: 'Dec 28, 2026 • 09:30 AM (Post-Op Check)',
  },
};

export function getEmrForPatient(uhid, fallbackPatient) {
  if (emrRecordsByUhid[uhid]) {
    return emrRecordsByUhid[uhid];
  }
  const name = fallbackPatient?.patientName || fallbackPatient?.name || 'Patient';
  const age = fallbackPatient?.age || 45;
  const gender = fallbackPatient?.gender || 'Male';
  return {
    uhid: uhid || 'BLH240983',
    name,
    age,
    gender,
    bloodGroup: 'B+',
    vitals: {
      bp: '124/80 mmHg',
      pulse: '74 bpm',
      weight: '70 kg',
      temperature: '98.4 °F',
      bmi: '23.8 kg/m²',
      spo2: '99%',
      recordedDate: 'Dec 21, 2026',
    },
    labTests: [
      {
        id: 'LT-06323',
        name: 'PSA & Renal Function Panel',
        department: 'Clinical Biochemistry',
        reportDate: 'Dec 20, 2026',
        summary: 'PSA 1.8 ng/mL • Creatinine 1.0 mg/dL',
        presentParameters: [
          { name: 'Total PSA', value: '1.8', unit: 'ng/mL', range: '0.0 – 4.0', status: 'Normal' },
          { name: 'Serum Creatinine', value: '1.0', unit: 'mg/dL', range: '0.7 – 1.3', status: 'Normal' },
        ],
        previousParameters: [
          { name: 'Total PSA', value: '1.9', unit: 'ng/mL', range: '0.0 – 4.0', status: 'Normal' },
          { name: 'Serum Creatinine', value: '1.1', unit: 'mg/dL', range: '0.7 – 1.3', status: 'Normal' },
        ],
      },
    ],
    prescriptions: {
      present: {
        id: 'RX-2026-890',
        date: 'Dec 21, 2026',
        doctor: fallbackPatient?.doctor || 'Dr. Arvind K',
        department: 'Urology & Surgeries',
        advice: 'Maintain hydration 2.5L/day. Follow up with imaging.',
        medicines: [
          {
            name: 'Potassium Citrate 1080 mg',
            description: 'Urinary alkalinizer for stone prevention',
            dosage: '1 Tablet',
            frequency: '1 - 0 - 1 (Morning, Night)',
            duration: '30 Days',
            instructions: 'After meals with glass of water',
          },
        ],
      },
      previous: {
        id: 'RX-2026-790',
        date: 'Dec 01, 2026',
        doctor: 'Dr. Arvind K',
        department: 'Urology & Surgeries',
        advice: 'Pain management as needed.',
        medicines: [
          {
            name: 'Drotaverine 80 mg',
            description: 'Antispasmodic for renal colic',
            dosage: '1 Tablet',
            frequency: 'As Needed',
            duration: '5 Days',
            instructions: 'For flank pain',
          },
        ],
      },
    },
    alerts: [
      {
        id: 'ALT-883',
        title: 'Urolithiasis Follow-up',
        priority: 'Low',
        description: 'Monitor for flank pain or hematuria.',
        detectedAt: 'Dec 21, 2026 • 10:15 AM',
        clinicalSignificance: 'Distal ureteric calculus requires interval imaging to confirm passage.',
        recommendedActions: ['Repeat KUB X-Ray in 2 weeks', 'Maintain 2.5L daily fluid intake'],
      },
    ],
    visitSummary: {
      visitDate: 'Dec 21, 2026',
      visitType: fallbackPatient?.type || 'Follow-up',
      doctor: fallbackPatient?.doctor || 'Dr. Arvind K',
      department: 'Urology & Surgeries',
      summaryText: `${age}Y ${gender} evaluated for ${fallbackPatient?.reason || 'urological follow-up'}.`,
      clinicalContext: 'Demonstration data: Stable urological follow-up with conservative medical management.',
      history: [
        {
          id: 'VH-301',
          title: fallbackPatient?.reason || 'Urology Consultation',
          description: 'Reviewed symptoms and current medications.',
          date: 'Dec 21, 2026',
        },
      ],
    },
    radiology: [
      {
        id: 'IMG-7303',
        name: 'KUB Ultrasound',
        impression: 'No acute hydronephrosis.',
      },
    ],
    timeline: [
      { date: 'Dec 01, 2026', title: 'Initial Consultation', desc: 'Flank pain evaluation', status: 'Completed' },
      { date: 'Dec 10, 2026', title: 'Follow-up', desc: 'Symptom improvement', status: 'Completed' },
      { date: 'Dec 18, 2026', title: 'Lab Test', desc: 'RFT & Urine Analysis', status: 'Completed' },
      { date: 'Dec 20, 2026', title: 'Report Review', desc: 'All parameters normal', status: 'Completed' },
      { date: 'Dec 21, 2026', title: 'Treatment Plan', desc: 'Continue hydration & meds', status: 'In Progress' },
      { date: 'Jan 05, 2027', title: 'Next Appointment', desc: 'Interval KUB check', status: 'Scheduled' },
    ],
    stats: { totalVisits: 3, consultations: 2, labTests: 2, reportsReviewed: 2 },
    nextAppointment: 'Jan 05, 2027 • 11:00 AM',
  };
}
