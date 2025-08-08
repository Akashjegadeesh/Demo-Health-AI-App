// Simple UI interactions + simulated AI analysis
document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('login-btn');
  const loginScreen = document.getElementById('login-screen');
  const appScreen = document.getElementById('app-screen');
  const userGreet = document.getElementById('user-greet');
  const logoutBtn = document.getElementById('logout-btn');

  const uploadOpen = document.getElementById('upload-open');
  const uploadModal = document.getElementById('upload-modal');
  const closeUpload = document.getElementById('close-upload');
  const startUpload = document.getElementById('start-upload');
  const uploadProgress = document.getElementById('upload-progress');
  const uploadBar = document.getElementById('upload-bar');
  const analysisContent = document.getElementById('analysis-content');
  const medsCard = document.getElementById('meds-card');
  const medsContent = document.getElementById('meds-content');
  const historyList = document.getElementById('history-list');

  const symptomOpen = document.getElementById('symptom-open');
  const symptomModal = document.getElementById('symptom-modal');
  const closeSymptom = document.getElementById('close-symptom');
  const runSymptom = document.getElementById('run-symptom');
  const symptomResult = document.getElementById('symptom-result');

  const bookOpen = document.getElementById('book-open');
  const bookModal = document.getElementById('book-modal');
  const closeBook = document.getElementById('close-book');
  const confirmBook = document.getElementById('confirm-book');
  const bookResult = document.getElementById('book-result');

  // Login flow (mock)
  loginBtn.addEventListener('click', () => {
    const email = document.getElementById('email').value || 'Patient';
    const username = email.split('@')[0] || 'Patient';
    userGreet.textContent = `Hello, ${username}`;
    loginScreen.classList.remove('active');
    appScreen.classList.add('active');
  });

  logoutBtn.addEventListener('click', () => {
    appScreen.classList.remove('active');
    loginScreen.classList.add('active');
  });

  // Upload modal
  uploadOpen.addEventListener('click', () => {
    uploadModal.classList.add('active');
  });

  closeUpload.addEventListener('click', () => {
    uploadModal.classList.remove('active');
  });

  startUpload.addEventListener('click', () => {
    uploadProgress.style.display = 'block';
    uploadBar.style.width = '0%';
    analysisContent.innerHTML = `<p class="muted">Analyzing... Please wait.</p>`;

    let pct = 0;
    const t = setInterval(() => {
      pct += Math.floor(Math.random() * 12) + 6;
      if (pct >= 100) pct = 100;
      uploadBar.style.width = pct + '%';

      if (pct === 100) {
        clearInterval(t);
        setTimeout(() => {
          const diagnosis = simulateDiagnosis();
          const html = `
            <div>
              <p><strong>AI Suggestion:</strong> ${diagnosis.label}</p>
              <p>Confidence: <strong>${diagnosis.confidence}%</strong></p>
              <p><em>Recommended action:</em> ${diagnosis.action}</p>
            </div>
          `;
          analysisContent.innerHTML = html;

          // Show meds if any
          if (diagnosis.meds) {
            medsContent.innerHTML = diagnosis.meds.map(m => `
              <div class="pill">
                <strong>${m.name}</strong> — ${m.dose}<br/>
                <small>${m.notes}</small>
              </div>
            `).join('');
            medsCard.style.display = 'block';
          }

          // Add to history
          const li = document.createElement('li');
          const now = new Date().toLocaleDateString();
          li.innerHTML = `<strong>Uploaded Report</strong> — ${diagnosis.label} • ${now}`;
          historyList.prepend(li);

          uploadModal.classList.remove('active');
          uploadProgress.style.display = 'none';
        }, 700);
      }
    }, 500);
  });

  // Symptom checker
  symptomOpen.addEventListener('click', () => symptomModal.classList.add('active'));
  closeSymptom.addEventListener('click', () => symptomModal.classList.remove('active'));

  runSymptom.addEventListener('click', () => {
    const symptoms = document.getElementById('symptoms').value;
    const duration = document.getElementById('duration').value || 0;
    symptomResult.innerHTML = `<p class="muted">Analyzing symptoms...</p>`;

    setTimeout(() => {
      const out = simulateSymptoms(symptoms, duration);
      symptomResult.innerHTML = `<strong>Possible:</strong> ${out.possible}<br/><strong>Urgency:</strong> ${out.urgency}`;
      if (out.urgency === 'High') {
        symptomResult.innerHTML += `<p class="muted small">Recommend booking an appointment.</p>`;
      }
    }, 900);
  });

  // Booking
  bookOpen.addEventListener('click', () => bookModal.classList.add('active'));
  closeBook.addEventListener('click', () => bookModal.classList.remove('active'));

  confirmBook.addEventListener('click', () => {
    const spec = document.getElementById('specialty').value;
    const dt = document.getElementById('appt-datetime').value;
    if (!dt) {
      bookResult.innerHTML = `<span style="color:#a00">Please pick date & time</span>`;
      return;
    }
    bookResult.innerHTML = `<strong>Booked:</strong> ${spec} • ${new Date(dt).toLocaleString()}`;
    setTimeout(() => {
      bookModal.classList.remove('active');
    }, 900);
  });

  // Simulated functions
  function simulateDiagnosis() {
    const samples = [
      {
        label: 'Mild Pneumonia',
        confidence: 88,
        action: 'See pulmonologist within 3 days',
        meds: [{ name: 'Amoxicillin', dose: '500mg TID - 7 days', notes: 'Take after food' }]
      },
      {
        label: 'No acute findings',
        confidence: 92,
        action: 'Routine follow-up in 3 months',
        meds: null
      },
      {
        label: 'Fracture suspected',
        confidence: 81,
        action: 'Orthopedic consult recommended',
        meds: [{ name: 'Analgesic', dose: 'Paracetamol 500mg PRN', notes: 'Max 4g/day' }]
      },
      {
        label: 'Possible Cardiomegaly',
        confidence: 75,
        action: 'Refer to cardiology for echo',
        meds: null
      }
    ];
    return samples[Math.floor(Math.random() * samples.length)];
  }

  function simulateSymptoms(txt, days) {
    const t = (txt || '').toLowerCase();
    if (t.includes('chest') || t.includes('shortness') || t.includes('breath') || days > 5) {
      return { possible: 'Lower respiratory infection / urgent cardiac rule-out', urgency: 'High' };
    }
    if (t.includes('fever') || t.includes('cough')) {
      return { possible: 'Viral or bacterial infection', urgency: 'Medium' };
    }
    return { possible: 'Common cold / non-urgent', urgency: 'Low' };
  }
});
