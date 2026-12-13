// ═══════════════════════════════════════════
//  PrepAI — Application Logic
// ═══════════════════════════════════════════

// ── Navigation & Profile ──
let currentSection = 'home';
let userProfile = null;

const SECTION_META = {
  home:      { num: '00', title: 'The sheet',      fold: null },
  resume:    { num: '01', title: 'Resume',         fold: 0 },
  concepts:  { num: '02', title: 'Concepts',       fold: 1 },
  interview: { num: '03', title: 'Mock interview', fold: 2 },
  dashboard: { num: '04', title: 'Readiness',      fold: 3 }
};

function showSection(name) {
  const section = document.getElementById('sec-' + name);
  if (!section) return;

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  section.classList.add('active');
  
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.section === name);
  });

  const meta = SECTION_META[name] || SECTION_META.home;
  const stepEl = document.getElementById('topbarStep');
  const titleEl = document.getElementById('topbarTitle');
  const numEl = document.getElementById('railCurrentNum');
  const labelEl = document.getElementById('railCurrentLabel');
  if (stepEl) stepEl.textContent = meta.num;
  if (titleEl) titleEl.textContent = meta.title;
  if (numEl) numEl.textContent = meta.num;
  if (labelEl) labelEl.textContent = meta.title;
  document.querySelectorAll('.rail-ticks span').forEach((tick, i) => {
    tick.classList.toggle('active', meta.fold === i);
  });
  
  currentSection = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('navLinks').classList.remove('open');

  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('#sec-' + name + ' .fade-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 100);
    });
  }, 100);

  if (name === 'dashboard') updateDashboard();
}

// ── Fold hero (landing sheet) ──
const FOLDS = {
  resume: {
    num: '01', term: 'Face fold', name: 'Resume', kanji: '一',
    desc: 'Build an ATS-ready resume with a live preview, keyword checks, and a score you can act on.'
  },
  concepts: {
    num: '02', term: 'Mountain fold', name: 'Concepts', kanji: '二',
    desc: 'Pick a role and work the topics it is tested on, as cards you can review in a sitting.'
  },
  interview: {
    num: '03', term: 'Valley fold', name: 'Mock interview', kanji: '三',
    desc: 'A short run of questions, scored on relevance, depth, and clarity, with the ideal answer while it is fresh.'
  },
  dashboard: {
    num: '04', term: 'Bird base', name: 'Readiness', kanji: '四',
    desc: 'A readiness sheet built from your resume, reviewed cards, and mock scores, with the next gap named.'
  }
};

function selectFold(el) {
  const key = el.dataset.fold;
  const fold = FOLDS[key];
  if (!fold) return;

  const sheet = document.getElementById('foldSheet');
  if (sheet) sheet.dataset.fold = key;

  document.querySelectorAll('.fold-step').forEach(step => {
    const active = step === el;
    step.classList.toggle('active', active);
    step.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const set = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };
  set('foldPreviewNum', fold.num);
  set('foldPreviewTerm', fold.term);
  set('foldPreviewTitle', fold.name);
  set('foldPreviewDesc', fold.desc);
  set('foldPreviewAction', 'Open fold ' + fold.num + ' · ' + fold.name);

  const kanji = document.querySelector('.sheet-margin .kanji');
  const label = document.querySelector('.sheet-margin-label');
  if (kanji) kanji.textContent = fold.kanji;
  if (label) label.innerHTML = 'Fold<br>' + fold.num + ' / 04';
}

function openActiveFold() {
  const sheet = document.getElementById('foldSheet');
  showSection(sheet ? sheet.dataset.fold : 'resume');
}

// ── Onboarding & Profile ──
let authMode = 'signup';
let currentUser = null;

function toggleProfileModal() {
  document.getElementById('authModal').classList.toggle('active');
}

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === 'signup';
  
  document.getElementById('authTitle').textContent = isSignup ? 'Create your prep profile' : 'Pick up where you left off';
  document.getElementById('authDesc').textContent = isSignup
    ? 'Your profile and progress are saved in this browser. Nothing is sent anywhere.'
    : 'Your saved profile is stored locally in this browser.';
  document.getElementById('authMainBtn').textContent = isSignup ? 'Continue' : 'Log in';
  document.getElementById('authFooter').innerHTML = isSignup ?
    'Already have a profile? <a href="#" onclick="setAuthMode(\'login\'); return false;">Log in</a>' :
    'New here? <a href="#" onclick="setAuthMode(\'signup\'); return false;">Create a profile</a>';

  document.getElementById('tabSignup').classList.toggle('active', isSignup);
  document.getElementById('tabLogin').classList.toggle('active', !isSignup);
  
  document.getElementById('authStep1').style.display = 'block';
  document.getElementById('authStep2').style.display = 'none';
}

function handleAuth() {
  const email = document.getElementById('a-email').value.trim();
  const password = document.getElementById('a-password').value.trim();

  if (!email || !password) { alert('Please enter both email and password'); return; }
  if (!email.includes('@')) { alert('Please enter a valid email (e.g. name@gmail.com)'); return; }

  if (authMode === 'login') {
    const saved = localStorage.getItem('prepai_user_' + email);
    if (saved) {
      const user = JSON.parse(saved);
      if (user.password === password) {
        currentUser = user;
        userProfile = user.profile;
        localStorage.setItem('prepai_logged_in_as', email);
        loginSuccess();
      } else {
        alert('Incorrect password');
      }
    } else {
      alert('User not found. Please sign up.');
    }
  } else {
    document.getElementById('authStep1').style.display = 'none';
    document.getElementById('authStep2').style.display = 'block';
    document.getElementById('authTitle').textContent = 'Complete your profile';
  }
}

function completeOnboarding() {
  const name = document.getElementById('p-name').value.trim();
  const role = document.getElementById('p-role').value;
  const exp = document.getElementById('p-experience').value;

  if (!name) { alert('Please enter your name'); return; }

  const email = document.getElementById('a-email').value.trim();
  const password = document.getElementById('a-password').value.trim();

  userProfile = { name, role, exp };
  currentUser = { email, password, profile: userProfile };
  
  localStorage.setItem('prepai_user_' + email, JSON.stringify(currentUser));
  localStorage.setItem('prepai_logged_in_as', email);
  
  loginSuccess();
}

function loginSuccess() {
  // ⚠️ Always clear ALL fields first to prevent previous user's data leaking
  clearAllFormFields();

  updateUIFromProfile();
  syncProfileWithApp();
  document.getElementById('authModal').classList.remove('active');
  
  // Show logout button in sidebar
  document.getElementById('navLogoutBtn').style.display = 'flex';
  syncSidebarProfile();
  
  showSection('dashboard');
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = 'Welcome, ' + userProfile.name + '.';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ── Shared field-clearing helper (used by both login and logout) ──
function clearAllFormFields() {
  const fieldIds = [
    'r-name','r-email','r-phone','r-linkedin','r-github','r-summary',
    'r-degree','r-university','r-year','r-gpa','r-coursework',
    'r-jobtitle','r-company','r-duration','r-jobdesc',
    'r-proj1name','r-proj1tech','r-proj1desc',
    'r-proj2name','r-proj2tech','r-proj2desc',
    'r-techskills','r-softskills','r-certs','r-languages',
    'a-email','a-password','p-name'
  ];
  fieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  // Reset resume preview
  const preview = document.getElementById('resumePreview');
  if (preview) preview.innerHTML = '<p class="preview-empty">Start filling in your details to see the live preview.</p>';
}

function logout() {
  if (!confirm('Are you sure you want to logout?')) return;

  // 1. Clear session (keep account data for next login)
  localStorage.removeItem('prepai_logged_in_as');

  // 2. Reset all in-memory state
  currentUser = null;
  userProfile = null;

  // 3. Clear all fields using shared helper
  clearAllFormFields();


  // 5. Reset sidebar UI
  document.getElementById('navUserName').textContent = 'Sign up or log in';
  document.getElementById('navLogoutBtn').style.display = 'none';
  syncSidebarProfile();
  // Close sidebar if open
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.remove('open');
  const ov = document.getElementById('sidebarOverlay');
  if (ov) ov.classList.remove('active');

  // 6. Reset dashboard UI
  const dashName = document.getElementById('dashUserName');
  if (dashName) dashName.textContent = 'Candidate';
  const dashRole = document.getElementById('dashUserRole');
  if (dashRole) dashRole.textContent = 'Full Stack';

  // 7. Go to home and show login modal
  showSection('home');
  setTimeout(() => {
    setAuthMode('login');
    document.getElementById('authModal').classList.add('active');
  }, 400);

  // Toast
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = 'You have been logged out.';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function updateUIFromProfile() {
  if (!userProfile) return;
  document.getElementById('navUserName').textContent = userProfile.name.split(' ')[0];
  
  const dName = document.getElementById('dashUserName');
  if (dName) dName.textContent = userProfile.name.split(' ')[0];
  
  const dRole = document.getElementById('dashUserRole');
  if (dRole) dRole.textContent = userProfile.role;
}

function syncProfileWithApp() {
  if (!userProfile) return;

  // Always overwrite fields with the current user's profile (force = no guard)
  const rName = document.getElementById('r-name');
  if (rName) rName.value = userProfile.name;
  
  const rJob = document.getElementById('r-jobtitle');
  if (rJob) rJob.value = userProfile.role;

  // Auto-fill Interview
  const roleNames = Object.keys(interviewDB);
  const idx = roleNames.indexOf(userProfile.role);
  if (idx !== -1) {
    selectedRole = idx;
    document.querySelectorAll('.role-card').forEach((c, i) => {
      c.classList.toggle('selected', i === idx);
    });
  }
  selectedLevel = userProfile.exp;
  document.querySelectorAll('.level-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.level === userProfile.exp);
  });
  updateStartBtn();
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── Sidebar Toggle ──
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const isOpen = sidebar.classList.contains('open');

  if (isOpen) {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  } else {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    syncSidebarProfile();
  }
}

function syncSidebarProfile() {
  const profile = userProfile;
  const avatar = document.getElementById('sidebarAvatar');
  const avatarTrigger = document.getElementById('sidebarAvatarText');
  const nameEl = document.getElementById('sidebarUserName');
  const emailEl = document.getElementById('sidebarUserEmail');

  if (profile && profile.name) {
    const initials = profile.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    avatar.textContent = initials;
    avatarTrigger.textContent = initials;
    nameEl.textContent = profile.name;
    emailEl.textContent = (currentUser && currentUser.email) || 'Stored locally';
  } else {
    avatar.textContent = '?';
    avatarTrigger.textContent = '?';
    nameEl.textContent = 'Guest';
    emailEl.textContent = 'Not signed in';
  }
}

// ── Theme Toggle (day sheet is the default) ──
function applyThemeState() {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const btn = document.getElementById('themeToggleBtn');
  const sidebarText = document.getElementById('sidebarThemeText');
  if (btn) btn.setAttribute('aria-label', dark ? 'Switch to day sheet' : 'Switch to night sheet');
  if (sidebarText) sidebarText.textContent = dark ? 'Night sheet' : 'Day sheet';
}

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.getAttribute('data-theme') === 'dark';

  if (dark) {
    root.removeAttribute('data-theme');
    localStorage.setItem('prepai_theme', 'light');
  } else {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('prepai_theme', 'dark');
  }
  applyThemeState();
}

// Apply saved theme on load
(function initTheme() {
  if (localStorage.getItem('prepai_theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  applyThemeState();
})();

// Navbar scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ── Intersection Observer for fade-up ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ═══════════════════════════════════════════
//  AI-Powered Resume Builder
// ═══════════════════════════════════════════
let resumeStep = 0;
let targetRole = null;
const TOTAL_STEPS = 5;

// Role-specific keywords for ATS optimization
const roleKeywords = {
  frontend: ['JavaScript','TypeScript','React','Vue','Angular','CSS','HTML','Webpack','Next.js','Redux','Tailwind','Responsive Design','REST API','GraphQL','Git','Figma','UI/UX','Accessibility','Performance','Testing'],
  backend: ['Node.js','Python','Java','SQL','PostgreSQL','MongoDB','REST','GraphQL','Docker','Kubernetes','AWS','Microservices','Redis','CI/CD','Authentication','Scalability','Linux','Git','API Design','Security'],
  fullstack: ['JavaScript','TypeScript','React','Node.js','Python','SQL','MongoDB','Docker','AWS','REST','GraphQL','Git','CI/CD','Agile','Testing','Microservices','Redis','Next.js','PostgreSQL','Deployment'],
  data: ['Python','R','SQL','TensorFlow','PyTorch','Pandas','NumPy','Machine Learning','Deep Learning','Statistics','Data Visualization','Tableau','Jupyter','Scikit-learn','NLP','Big Data','Spark','ETL','A/B Testing','Feature Engineering'],
  devops: ['Docker','Kubernetes','AWS','Terraform','CI/CD','Jenkins','Linux','Ansible','Monitoring','Prometheus','Grafana','Git','Python','Bash','Infrastructure as Code','Security','Networking','CloudFormation','Helm','Automation'],
  mobile: ['React Native','Flutter','Swift','Kotlin','iOS','Android','REST API','Firebase','Git','UI/UX','App Store','Testing','Redux','TypeScript','Push Notifications','SQLite','Offline Storage','Performance','CI/CD','Agile'],
  ml: ['Python','TensorFlow','PyTorch','Scikit-learn','Deep Learning','NLP','Computer Vision','MLOps','Docker','AWS','Data Pipeline','Feature Engineering','Model Deployment','Statistics','SQL','Pandas','NumPy','Keras','Transformers','A/B Testing'],
  pm: ['Product Strategy','Roadmap','Agile','Scrum','User Research','A/B Testing','Analytics','Stakeholder Management','Jira','SQL','Data-Driven','KPIs','OKRs','Wireframing','Prioritization','Market Analysis','Go-to-Market','Cross-Functional','User Stories','MVP']
};

const actionVerbsDB = {
  'Technical Achievement': ['Architected','Engineered','Developed','Implemented','Optimized','Automated','Integrated','Deployed','Refactored','Debugged','Migrated','Scaled'],
  'Leadership': ['Led','Directed','Mentored','Coordinated','Spearheaded','Managed','Oversaw','Supervised','Guided','Championed'],
  'Impact & Results': ['Increased','Reduced','Improved','Accelerated','Streamlined','Boosted','Delivered','Achieved','Generated','Maximized'],
  'Collaboration': ['Collaborated','Partnered','Facilitated','Presented','Communicated','Negotiated','Aligned','Consulted','Contributed','Supported'],
  'Analysis & Research': ['Analyzed','Researched','Evaluated','Assessed','Identified','Discovered','Investigated','Designed','Formulated','Defined']
};

function selectTargetRole(el) {
  document.querySelectorAll('.role-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  targetRole = el.dataset.role;
}

function showResumeStep(step) {
  resumeStep = step;
  document.querySelectorAll('.resume-step').forEach((s, i) => s.style.display = i === step ? 'block' : 'none');
  document.querySelectorAll('.step-tab').forEach((t, i) => t.classList.toggle('active', i === step));
  document.getElementById('prevStepBtn').style.display = step > 0 ? 'inline-block' : 'none';
  document.getElementById('nextStepBtn').innerHTML = step < TOTAL_STEPS - 1
    ? 'Next step<svg class="icon" aria-hidden="true"><use href="#i-chevron-right"></use></svg>'
    : 'Finish &amp; analyze';
}

function changeStep(dir) {
  const next = resumeStep + dir;
  if (next >= 0 && next < TOTAL_STEPS) showResumeStep(next);
  else if (next >= TOTAL_STEPS) runAIAnalysis();
}

function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

function makeBullets(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length <= 1) return `<p>${esc(text)}</p>`;
  return '<ul class="bullet-list">' + lines.map(l => `<li>${esc(l.replace(/^[•\-–]\s*/, ''))}</li>`).join('') + '</ul>';
}

function makeSkillTags(text) {
  const skills = text.split(/[,;]/).map(s => s.trim()).filter(Boolean);
  return '<div class="skill-tags">' + skills.map(s => `<span class="skill-tag">${esc(s)}</span>`).join('') + '</div>';
}

function updatePreview() {
  const g = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  const name = g('r-name'), email = g('r-email'), phone = g('r-phone');
  const linkedin = g('r-linkedin'), github = g('r-github'), summary = g('r-summary');
  const degree = g('r-degree'), uni = g('r-university'), year = g('r-year'), gpa = g('r-gpa'), coursework = g('r-coursework');
  const jobtitle = g('r-jobtitle'), company = g('r-company'), dur = g('r-duration'), jobdesc = g('r-jobdesc');
  const p1name = g('r-proj1name'), p1tech = g('r-proj1tech'), p1desc = g('r-proj1desc');
  const p2name = g('r-proj2name'), p2tech = g('r-proj2tech'), p2desc = g('r-proj2desc');
  const tech = g('r-techskills'), soft = g('r-softskills'), certs = g('r-certs'), langs = g('r-languages');

  if (!(name || email || summary || degree || jobtitle || tech || p1name)) {
    document.getElementById('resumePreview').innerHTML = '<p class="preview-empty">Start filling in your details to see the live preview.</p>';
    return;
  }

  let html = '';
  if (name) html += `<h2 style="text-align:center;border:none;margin-bottom:2px;">${esc(name)}</h2>`;
  const contact = [email, phone, linkedin, github].filter(Boolean);
  if (contact.length) html += `<p class="contact-line">${contact.map(esc).join(' &nbsp;|&nbsp; ')}</p>`;

  if (summary) html += `<div class="resume-section"><h3>Professional Summary</h3><p>${esc(summary)}</p></div>`;

  if (degree || uni) {
    html += `<div class="resume-section"><h3>Education</h3>`;
    html += `<div style="display:flex;justify-content:space-between;align-items:baseline;">`;
    if (degree) html += `<p><strong>${esc(degree)}</strong></p>`;
    if (year) html += `<p style="color:#888;font-size:0.78rem;">${esc(year)}</p>`;
    html += `</div>`;
    if (uni) html += `<p>${esc(uni)}${gpa ? ' &nbsp;|&nbsp; GPA: ' + esc(gpa) : ''}</p>`;
    if (coursework) html += `<p style="color:#666;font-size:0.78rem;margin-top:4px;"><em>Coursework: ${esc(coursework)}</em></p>`;
    html += `</div>`;
  }

  if (jobtitle || company) {
    html += `<div class="resume-section"><h3>Experience</h3>`;
    html += `<div style="display:flex;justify-content:space-between;align-items:baseline;">`;
    html += `<p><strong>${esc(jobtitle)}</strong>${company ? ' — ' + esc(company) : ''}</p>`;
    if (dur) html += `<p style="color:#888;font-size:0.78rem;">${esc(dur)}</p>`;
    html += `</div>`;
    if (jobdesc) html += makeBullets(jobdesc);
    html += `</div>`;
  }

  if (p1name || p2name) {
    html += `<div class="resume-section"><h3>Projects</h3>`;
    if (p1name) {
      html += `<p><strong>${esc(p1name)}</strong>${p1tech ? ' <span style="color:#888;font-size:0.76rem;">| ' + esc(p1tech) + '</span>' : ''}</p>`;
      if (p1desc) html += makeBullets(p1desc);
    }
    if (p2name) {
      html += `<p style="margin-top:10px;"><strong>${esc(p2name)}</strong>${p2tech ? ' <span style="color:#888;font-size:0.76rem;">| ' + esc(p2tech) + '</span>' : ''}</p>`;
      if (p2desc) html += makeBullets(p2desc);
    }
    html += `</div>`;
  }

  if (tech) html += `<div class="resume-section"><h3>Technical Skills</h3>${makeSkillTags(tech)}</div>`;
  if (soft) html += `<div class="resume-section"><h3>Soft Skills</h3><p>${esc(soft)}</p></div>`;
  if (certs) html += `<div class="resume-section"><h3>Certifications</h3><p>${esc(certs)}</p></div>`;
  if (langs) html += `<div class="resume-section"><h3>Languages</h3><p>${esc(langs)}</p></div>`;

  document.getElementById('resumePreview').innerHTML = html;
}

// ── AI Analysis Engine ──
function getAllResumeText() {
  const ids = ['r-name','r-email','r-summary','r-degree','r-university','r-jobtitle','r-company','r-jobdesc','r-proj1name','r-proj1tech','r-proj1desc','r-proj2name','r-proj2tech','r-proj2desc','r-techskills','r-softskills','r-certs','r-coursework'];
  return ids.map(id => { const el = document.getElementById(id); return el ? el.value : ''; }).join(' ').toLowerCase();
}

function runAIAnalysis() {
  const panel = document.getElementById('aiPanel');
  panel.style.display = 'block';
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const text = getAllResumeText();
  const g = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };

  // 1) ATS Score
  let score = 0;
  const checks = [
    g('r-name'), g('r-email'), g('r-phone'), g('r-summary'),
    g('r-degree'), g('r-university'), g('r-jobtitle'), g('r-company'),
    g('r-jobdesc'), g('r-techskills'), g('r-proj1name')
  ];
  const filled = checks.filter(Boolean).length;
  score += Math.round((filled / checks.length) * 40); // 40 pts for completeness

  if (g('r-summary').split(' ').length >= 15) score += 10;
  if (/\d/.test(g('r-jobdesc'))) score += 15; // has numbers
  if (g('r-jobdesc').split('\n').length >= 2) score += 5; // has bullets
  if (g('r-proj1name')) score += 10;
  if (targetRole) {
    const kw = roleKeywords[targetRole] || [];
    const found = kw.filter(k => text.includes(k.toLowerCase()));
    score += Math.min(Math.round((found.length / Math.max(kw.length, 1)) * 20), 20);
  }
  score = Math.min(score, 100);

  // Animate score and fill the meter
  const meter = document.getElementById('atsScoreMeter');
  const numEl = document.getElementById('atsScoreNum');
  if (meter) {
    meter.style.width = score + '%';
    meter.dataset.level = score >= 80 ? 'high' : score >= 50 ? 'mid' : 'low';
  }
  let cur = 0;
  const scoreAnim = setInterval(() => {
    cur += 2;
    if (cur > score) { cur = score; clearInterval(scoreAnim); }
    numEl.textContent = cur;
  }, 20);
  document.getElementById('atsScoreLabel').textContent =
    score >= 80 ? 'Well optimized. Keep the keywords specific to the role.' :
    score >= 50 ? 'Solid base. The fixes below will raise the score.' :
    'Needs work. Start with the sections and keywords called out below.';

  // 2) Keyword Analysis
  if (targetRole && roleKeywords[targetRole]) {
    const kw = roleKeywords[targetRole];
    const found = kw.filter(k => text.includes(k.toLowerCase()));
    const missing = kw.filter(k => !text.includes(k.toLowerCase()));
    let kwHTML = '<p class="ai-mini-label">Included ' + found.length + ' of ' + kw.length + '</p>';
    kwHTML += found.slice(0, 10).map(k => `<span class="keyword-tag found">${k}</span>`).join('');
    if (missing.length) {
      kwHTML += '<p class="ai-mini-label">Missing from the sheet</p>';
      kwHTML += missing.slice(0, 8).map(k => `<span class="keyword-tag missing">${k}</span>`).join('');
    }
    document.getElementById('keywordContent').innerHTML = kwHTML;
  } else {
    document.getElementById('keywordContent').innerHTML = '<p class="ai-placeholder">Select a target role above to see keyword analysis</p>';
  }

  // 3) Action Verb Analysis
  const desc = (g('r-jobdesc') + ' ' + g('r-proj1desc') + ' ' + g('r-proj2desc')).toLowerCase();
  const allVerbs = Object.values(actionVerbsDB).flat();
  const usedVerbs = allVerbs.filter(v => desc.includes(v.toLowerCase()));
  const suggestVerbs = allVerbs.filter(v => !desc.includes(v.toLowerCase()));
  let verbHTML = '';
  if (usedVerbs.length) {
    verbHTML += '<div class="suggestion-item success"><span class="suggestion-flag">Strong</span> Verbs detected: <strong>' + usedVerbs.slice(0, 5).join(', ') + '</strong></div>';
  }
  if (usedVerbs.length < 3) {
    verbHTML += '<div class="suggestion-item warning"><span class="suggestion-flag">Fix</span> Try starting bullets with: <strong>' + suggestVerbs.slice(0, 6).join(', ') + '</strong></div>';
  }
  if (!desc.trim()) verbHTML = '<div class="suggestion-item warning"><span class="suggestion-flag">Fix</span> Add experience or project descriptions to get a verb reading.</div>';
  document.getElementById('actionVerbContent').innerHTML = verbHTML;

  // 4) Quantifiable Achievements
  const hasNumbers = /\d+%|\d+\+|\d+x|\$\d+|\d+k|\d+ (users|requests|customers|clients|team|projects|features)/.test(desc);
  let achHTML = '';
  if (hasNumbers) {
    achHTML += '<div class="suggestion-item success"><span class="suggestion-flag">Strong</span> Measurable results found.</div>';
  } else if (desc.trim()) {
    achHTML += '<div class="suggestion-item warning"><span class="suggestion-flag">Fix</span> No numbers found. Add specific metrics where you can.</div>';
  }
  achHTML += '<div class="suggestion-item"><span class="suggestion-flag">Model</span> What a metric looks like:<ul class="suggestion-list"><li>Reduced load time by <strong>40%</strong></li><li>Served <strong>10K+</strong> daily users</li><li>Increased revenue by <strong>$50K</strong></li><li>Led a team of <strong>5 engineers</strong></li></ul></div>';
  document.getElementById('achievementContent').innerHTML = achHTML;

  // 5) Improvement Tips
  let tips = [];
  if (!g('r-summary')) tips.push({t:'Add a professional summary (2-3 sentences)', w:true});
  else if (g('r-summary').split(' ').length < 15) tips.push({t:'Expand your summary to at least 2-3 impactful sentences', w:true});
  if (!g('r-linkedin') && !g('r-github')) tips.push({t:'Add LinkedIn or GitHub links for credibility', w:true});
  if (!g('r-proj1name')) tips.push({t:'Add at least one project to showcase your skills', w:true});
  if (!g('r-certs')) tips.push({t:'Consider adding relevant certifications', w:false});
  if (!g('r-coursework')) tips.push({t:'Add relevant coursework to strengthen education section', w:false});
  if (g('r-jobdesc') && g('r-jobdesc').split('\n').length < 3) tips.push({t:'Add 3-5 bullet points per experience entry', w:true});
  if (g('r-techskills') && g('r-techskills').split(',').length < 5) tips.push({t:'List at least 8-10 technical skills for better ATS matching', w:true});
  if (!targetRole) tips.push({t:'Select a target job role for tailored keyword optimization', w:true});
  if (tips.length === 0) tips.push({t:'Your resume looks comprehensive! Keep refining with the keyword suggestions.', w:false});

  document.getElementById('improvementContent').innerHTML = tips.map(t =>
    `<div class="suggestion-item ${t.w ? 'warning' : ''}"><span class="suggestion-flag">${t.w ? 'Fix' : 'Idea'}</span> ${t.t}</div>`
  ).join('');
}

function closeAIPanel() { document.getElementById('aiPanel').style.display = 'none'; }

// ── Action Verbs Modal ──
function suggestActionVerbs() {
  const modal = document.getElementById('verbModal');
  modal.style.display = 'flex';
  let html = '';
  for (const [cat, verbs] of Object.entries(actionVerbsDB)) {
    html += `<div class="verb-category"><div class="verb-category-title">${cat}</div><div class="verb-list">`;
    html += verbs.map(v => `<span class="verb-chip" onclick="copyVerb(this,'${v}')">${v}</span>`).join('');
    html += `</div></div>`;
  }
  document.getElementById('verbCategories').innerHTML = html;
}

function copyVerb(el, verb) {
  navigator.clipboard.writeText(verb + ' ');
  el.classList.add('copied');
  setTimeout(() => { el.classList.remove('copied'); }, 1500);
}

function closeVerbModal() { document.getElementById('verbModal').style.display = 'none'; }

// ── Download Resume as PDF ──
function downloadResume() {
  const preview = document.getElementById('resumePreview');
  if (preview.querySelector('.preview-empty')) { alert('Please fill in your resume first!'); return; }
  const w = window.open('', '_blank');
  w.document.write(`<!DOCTYPE html><html><head><title>Resume</title><style>
    body{font-family:Georgia,'Times New Roman',serif;max-width:800px;margin:40px auto;color:#1a1a1a;line-height:1.6;padding:20px;}
    h2{font-size:1.6rem;border-bottom:2px solid #C63C24;padding-bottom:6px;margin-bottom:10px;}
    h3{font-size:0.9rem;color:#5a4a3a;text-transform:uppercase;letter-spacing:1.5px;border-bottom:1px solid #ddd3c2;padding-bottom:4px;margin-top:14px;margin-bottom:8px;}
    p,li{font-size:0.85rem;color:#3a342c;}.contact-line{text-align:center;color:#666;font-size:0.8rem;}
    .bullet-list{list-style:disc;padding-left:20px;}.skill-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;}
    .skill-tag{padding:3px 10px;background:#f3ede2;color:#4a4238;border-radius:2px;font-size:0.78rem;}
    @media print{body{margin:20px;}}
  </style></head><body>${preview.innerHTML}</body></html>`);
  w.document.close();
  setTimeout(() => { w.print(); }, 500);
}

// ═══════════════════════════════════════════
//  Study Concepts & Topic Preparation
// ═══════════════════════════════════════════
let selectedStudyRole = null;
let studyCardIndex = 0;
let studyCardData = [];
let studyProgress = {}; // { 'roleName-topicName': true }
let reviewedCards = new Set();

function initConcepts() {
  const grid = document.getElementById('studyRoleGrid');
  grid.innerHTML = '';
  Object.entries(studyPaths).forEach(([name], i) => {
    const card = document.createElement('div');
    card.className = 'study-role-card';
    card.innerHTML = `<div class="sr-icon">${String(i + 1).padStart(2, '0')}</div><div class="sr-name">${name}</div>`;
    card.onclick = () => {
      selectedStudyRole = name;
      document.querySelectorAll('.study-role-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      renderStudyPath(name);
    };
    grid.appendChild(card);
  });
}

function renderStudyPath(roleName) {
  const role = studyPaths[roleName];
  if (!role) return;
  document.getElementById('studyPlaceholder').style.display = 'none';
  const container = document.getElementById('studyPath');
  container.style.display = 'block';

  let html = '';
  role.path.forEach((level, li) => {
    const levelClass = level.level.toLowerCase();
    html += `<div class="path-level">`;
    html += `<div class="level-header">
      <span class="level-badge ${levelClass}">${level.level}</span>
      <h3>${level.level} Topics</h3>
      <span class="level-count">${level.topics.length} topic${level.topics.length > 1 ? 's' : ''}</span>
    </div>`;
    html += `<div class="topics-grid">`;
    level.topics.forEach((topic, ti) => {
      const key = roleName + '-' + topic.name;
      const done = studyProgress[key] || false;
      const pct = done ? 100 : 0;
      html += `<div class="topic-card" onclick="openStudyCards('${roleName}',${li},${ti})">
        <div class="topic-card-header">
          <span class="topic-card-icon">${String(ti + 1).padStart(2, '0')}</span>
          <span class="topic-card-name">${topic.name}</span>
        </div>
        <div class="topic-card-desc">${topic.desc}</div>
        <div class="topic-card-footer">
          <span class="topic-card-count">${topic.cards.length} cards</span>
          <span class="topic-card-btn">${done ? 'Reviewed' : 'Study'}</span>
        </div>
        <div class="topic-card-progress"><div class="topic-card-progress-fill" style="width:${pct}%"></div></div>
      </div>`;
    });
    html += `</div></div>`;
  });
  container.innerHTML = html;
}

function openStudyCards(roleName, levelIdx, topicIdx) {
  const topic = studyPaths[roleName].path[levelIdx].topics[topicIdx];
  studyCardData = topic.cards;
  studyCardIndex = 0;

  document.getElementById('studyCardTitle').textContent = topic.name;
  document.getElementById('studyCardDesc').textContent = topic.desc;
  document.getElementById('studyCardModal').style.display = 'flex';
  showStudyCard();

  // Mark as reviewed
  const key = roleName + '-' + topic.name;
  studyProgress[key] = true;
  reviewedCards.add(key);
  renderStudyPath(roleName);
}

function showStudyCard() {
  if (!studyCardData.length) return;
  const card = studyCardData[studyCardIndex];
  document.getElementById('studyCardQ').textContent = card.q;
  document.getElementById('studyCardA').textContent = card.a;
  document.getElementById('studyFlashcard').classList.remove('flipped');
  document.getElementById('studyCardCounter').textContent = `Card ${studyCardIndex + 1} of ${studyCardData.length}`;
}

function flipStudyCard() { document.getElementById('studyFlashcard').classList.toggle('flipped'); }

function nextStudyCard() {
  if (!studyCardData.length) return;
  studyCardIndex = (studyCardIndex + 1) % studyCardData.length;
  showStudyCard();
}

function prevStudyCard() {
  if (!studyCardData.length) return;
  studyCardIndex = (studyCardIndex - 1 + studyCardData.length) % studyCardData.length;
  showStudyCard();
}

function closeStudyCards() { document.getElementById('studyCardModal').style.display = 'none'; }


// ═══════════════════════════════════════════
//  Mock Interview — Enhanced
// ═══════════════════════════════════════════
let selectedRole = null;
let selectedLevel = null;
let selectedDomain = 'mixed';
let interviewQIndex = 0;
let interviewCount = 0;
let currentQuestions = [];
let sessionScores = [];
let performanceHistory = []; // Array of { date, role, score, strengths, weaknesses }
let voiceMode = false;
let isListening = false;
let recognition = null;

// Initialize Speech Recognition
function initSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const r = new SR();
  r.continuous = false;
  r.interimResults = true;
  r.lang = 'en-US';

  r.onstart = () => {
    isListening = true;
    document.getElementById('micBtn').classList.add('listening');
    document.getElementById('micStatus').style.display = 'flex';
    document.getElementById('micStatusText').textContent = 'Listening...';
  };

  r.onresult = (e) => {
    let interim = '', final = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript;
      else interim += e.results[i][0].transcript;
    }
    document.getElementById('chatInput').value = final || interim;
    document.getElementById('micStatusText').textContent = interim ? 'Hearing: ' + interim.slice(0, 40) + '...' : 'Processing...';
  };

  r.onend = () => {
    isListening = false;
    document.getElementById('micBtn').classList.remove('listening');
    document.getElementById('micStatus').style.display = 'none';
    // Auto-send if we have text
    const input = document.getElementById('chatInput');
    if (input.value.trim().length > 5) {
      setTimeout(() => sendAnswer(), 300);
    }
  };

  r.onerror = (e) => {
    isListening = false;
    document.getElementById('micBtn').classList.remove('listening');
    document.getElementById('micStatus').style.display = 'none';
    if (e.error !== 'no-speech' && e.error !== 'aborted') {
      console.warn('Speech recognition error:', e.error);
    }
  };

  return r;
}

function toggleMic() {
  if (!recognition) recognition = initSpeechRecognition();
  if (!recognition) { alert('Speech recognition is not supported in your browser. Please use Chrome.'); return; }

  if (isListening) {
    recognition.stop();
  } else {
    // Stop any ongoing TTS
    window.speechSynthesis.cancel();
    recognition.start();
  }
}

function toggleVoiceMode() {
  voiceMode = !voiceMode;
  const btn = document.getElementById('voiceToggle');
  const label = document.getElementById('voiceLabel');

  btn.classList.toggle('active', voiceMode);
  btn.setAttribute('aria-pressed', voiceMode ? 'true' : 'false');
  if (label) label.textContent = voiceMode ? 'Voice on' : 'Voice off';
  if (!voiceMode) window.speechSynthesis.cancel();
}

function speakText(text) {
  if (!voiceMode || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  // Strip markdown
  const clean = text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\n/g, '. ');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.rate = 1.0;
  utter.pitch = 1.0;
  // Try to pick a good voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.name.includes('Google') && v.lang.startsWith('en')) ||
                    voices.find(v => v.lang.startsWith('en'));
  if (preferred) utter.voice = preferred;
  window.speechSynthesis.speak(utter);
}

function selectLevel(el) {
  document.querySelectorAll('.level-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  selectedLevel = el.dataset.level;
  updateStartBtn();
}

function selectDomain(el) {
  document.querySelectorAll('.domain-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  selectedDomain = el.dataset.domain;
}

function updateStartBtn() {
  const btn = document.getElementById('startInterviewBtn');
  if (selectedRole !== null && selectedLevel) {
    btn.disabled = false;
    const roleName = Object.keys(interviewDB)[selectedRole];
    btn.textContent = `Start ${roleName} interview`;
  }
}

function initRoles() {
  const grid = document.getElementById('roleGrid');
  grid.innerHTML = '';
  Object.entries(interviewDB).forEach(([name], i) => {
    const card = document.createElement('div');
    card.className = 'role-card';
    card.innerHTML = `<div class="role-icon">${String(i + 1).padStart(2, '0')}</div><h4>${name}</h4>`;
    card.onclick = () => {
      selectedRole = i;
      document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      updateStartBtn();
    };
    grid.appendChild(card);
  });
}

function generateQuestions() {
  const roleName = Object.keys(interviewDB)[selectedRole];
  const role = interviewDB[roleName];
  const level = selectedLevel || 'mid';
  let questions = [];

  if (selectedDomain === 'mixed') {
    ['technical', 'behavioral', 'system-design'].forEach(d => {
      const pool = (role[d] && role[d][level]) || (role[d] && role[d]['mid']) || [];
      questions.push(...pool);
    });
  } else {
    const pool = (role[selectedDomain] && role[selectedDomain][level]) || (role[selectedDomain] && role[selectedDomain]['mid']) || [];
    questions.push(...pool);
  }
  // Shuffle
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return questions.slice(0, 6);
}

function startInterview() {
  if (selectedRole === null || !selectedLevel) return;
  currentQuestions = generateQuestions();
  if (currentQuestions.length === 0) { alert('No questions available for this combination.'); return; }
  interviewQIndex = 0;
  sessionScores = [];

  const roleName = Object.keys(interviewDB)[selectedRole];
  const role = interviewDB[roleName];
  document.getElementById('interviewSetup').style.display = 'none';
  document.getElementById('interviewChat').style.display = 'block';
  document.getElementById('sessionSummary').style.display = 'none';
  document.getElementById('interviewRole').textContent = roleName;
  document.getElementById('interviewLevelBadge').textContent = selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1);
  document.getElementById('interviewDomainBadge').textContent = selectedDomain.charAt(0).toUpperCase() + selectedDomain.slice(1);
  document.getElementById('interviewCounter').textContent = `Q1/${currentQuestions.length}`;
  document.getElementById('chatArea').innerHTML = '';
  document.getElementById('fbContent').style.display = 'none';
  document.getElementById('fbPlaceholder').style.display = 'block';
  askQuestion();
}

function askQuestion() {
  if (interviewQIndex >= currentQuestions.length) {
    addMsg('ai', `**Interview complete.** You answered all ${currentQuestions.length} questions.\n\nFolding your performance report...`);
    interviewCount++;
    setTimeout(() => showSessionSummary(), 1500);
    return;
  }
  document.getElementById('interviewCounter').textContent = `Q${interviewQIndex + 1}/${currentQuestions.length}`;

  const typing = document.createElement('div');
  typing.className = 'chat-msg ai';
  typing.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  document.getElementById('chatArea').appendChild(typing);
  scrollChat();

  setTimeout(() => {
    typing.remove();
    const q = currentQuestions[interviewQIndex];
    const prefix = interviewQIndex === 0 ? `Let's begin. First question:\n\n` : '';
    addMsg('ai', prefix + `**Q${interviewQIndex + 1}/${currentQuestions.length}:** ${q.q}`);
  }, 1000);
}

function sendAnswer() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || interviewQIndex >= currentQuestions.length) return;
  input.value = '';
  addMsg('user', text);

  const q = currentQuestions[interviewQIndex];

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'chat-msg ai';
  typing.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  document.getElementById('chatArea').appendChild(typing);
  scrollChat();

  setTimeout(() => {
    typing.remove();
    // Score the answer
    const scores = scoreAnswer(text, q);
    const avgScore = Math.round((scores.relevance + scores.depth + scores.clarity) / 3);

    // Chat feedback (brief)
    addMsg('ai', `**Score: ${avgScore}/10.** The feedback panel has the detailed read, the ideal answer, and the criteria.`);

    // Update feedback panel
    showFeedbackPanel(text, q, scores);

    // Track session scores
    sessionScores.push({ question: q.q, scores, criteriaMet: scores.criteriaMet, totalCriteria: q.criteria.length });

    interviewQIndex++;
    setTimeout(() => askQuestion(), 1500);
  }, 1500);
}

function scoreAnswer(answer, question) {
  const ans = answer.toLowerCase();
  const ideal = question.ideal.toLowerCase();

  // Relevance: keyword overlap with ideal answer
  const idealWords = ideal.split(/\W+/).filter(w => w.length > 3);
  const matchCount = idealWords.filter(w => ans.includes(w)).length;
  let relevance = Math.min(Math.round((matchCount / Math.max(idealWords.length, 1)) * 10), 10);

  // Depth: answer length and detail
  const wordCount = answer.split(/\s+/).length;
  let depth = wordCount >= 60 ? 9 : wordCount >= 30 ? 7 : wordCount >= 15 ? 5 : 3;

  // Clarity: structure indicators
  let clarity = 6;
  if (/\b(first|second|third|1\.|2\.|3\.)\b/i.test(answer)) clarity += 1;
  if (/\b(for example|such as|e\.g\.|like)\b/i.test(answer)) clarity += 1;
  if (/\b(because|therefore|result|impact)\b/i.test(answer)) clarity += 1;
  if (wordCount > 10) clarity += 1;
  clarity = Math.min(clarity, 10);

  // Criteria match
  const criteriaMet = question.criteria.filter(c => {
    const keywords = c.toLowerCase().split(/\W+/).filter(w => w.length > 3);
    return keywords.some(k => ans.includes(k));
  });

  // Boost scores based on criteria
  if (criteriaMet.length > 0) {
    relevance = Math.min(relevance + 1, 10);
    depth = Math.min(depth + 1, 10);
  }

  return { relevance, depth, clarity, criteriaMet };
}

function showFeedbackPanel(answer, question, scores) {
  document.getElementById('fbPlaceholder').style.display = 'none';
  document.getElementById('fbContent').style.display = 'block';

  const avg = Math.round((scores.relevance + scores.depth + scores.clarity) / 3);

  // Score pills
  document.getElementById('fbScoreRow').innerHTML = `
    <div class="fb-score-pill relevance"><span class="fb-score-val">${scores.relevance}</span>Relevance</div>
    <div class="fb-score-pill depth"><span class="fb-score-val">${scores.depth}</span>Depth</div>
    <div class="fb-score-pill clarity"><span class="fb-score-val">${scores.clarity}</span>Clarity</div>
    <div class="fb-score-pill overall"><span class="fb-score-val">${avg}</span>Overall</div>
  `;

  // Feedback
  let fbText = '';
  if (avg >= 8) fbText = 'Excellent answer! You demonstrated strong understanding of the topic.';
  else if (avg >= 6) fbText = 'Good answer with room for improvement. Consider adding more specific details.';
  else if (avg >= 4) fbText = 'Decent start, but missing key concepts. Review the ideal answer below.';
  else fbText = 'Needs significant improvement. Study the ideal answer and criteria below.';

  const tips = [];
  if (scores.relevance < 6) tips.push('Include more topic-specific terminology and concepts');
  if (scores.depth < 6) tips.push('Expand your answer with examples, trade-offs, or use cases');
  if (scores.clarity < 6) tips.push('Structure your answer with numbered points or clear sections');
  if (answer.split(/\s+/).length < 20) tips.push('Aim for longer, more detailed responses (30-60 words minimum)');

  document.getElementById('fbFeedback').innerHTML = `
    <div class="fb-section-title">Feedback</div>
    <div class="fb-section-body"><p>${fbText}</p>
    ${tips.length ? '<ul class="fb-tips">' + tips.map(t => `<li>${t}</li>`).join('') + '</ul>' : ''}</div>
  `;

  // Ideal answer
  document.getElementById('fbIdealAnswer').innerHTML = `
    <div class="fb-section-title">Ideal answer</div>
    <div class="fb-ideal">${question.ideal}</div>
  `;

  // Evaluation criteria
  const criteriaHTML = question.criteria.map(c => {
    const met = scores.criteriaMet.includes(c);
    return `<li><span class="fb-criteria-icon ${met ? 'met' : 'missed'}"></span>${c}</li>`;
  }).join('');

  document.getElementById('fbCriteria').innerHTML = `
    <div class="fb-section-title">Criteria met · ${scores.criteriaMet.length}/${question.criteria.length}</div>
    <ul class="fb-criteria-list">${criteriaHTML}</ul>
  `;
}

function addMsg(type, text) {
  const div = document.createElement('div');
  div.className = 'chat-msg ' + type;
  div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  document.getElementById('chatArea').appendChild(div);
  scrollChat();
  // Speak AI messages when voice mode is on
  if (type === 'ai' && voiceMode) speakText(text);
}

function scrollChat() {
  const area = document.getElementById('chatArea');
  area.scrollTop = area.scrollHeight;
}

function endInterview() {
  document.getElementById('interviewChat').style.display = 'none';
  document.getElementById('sessionSummary').style.display = 'none';
  document.getElementById('interviewSetup').style.display = 'block';
  selectedRole = null;
  selectedLevel = null;
  // Stop voice
  window.speechSynthesis.cancel();
  if (isListening && recognition) recognition.stop();
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.level-chip').forEach(c => c.classList.remove('active'));
  const btn = document.getElementById('startInterviewBtn');
  btn.disabled = true;
  btn.textContent = 'Select a role to begin';
}

function showSessionSummary() {
  document.getElementById('interviewChat').style.display = 'none';
  document.getElementById('sessionSummary').style.display = 'block';

  const roleName = Object.keys(interviewDB)[selectedRole];
  const n = sessionScores.length;
  if (n === 0) return;

  // Averages
  const avgR = Math.round(sessionScores.reduce((s,x) => s + x.scores.relevance, 0) / n);
  const avgD = Math.round(sessionScores.reduce((s,x) => s + x.scores.depth, 0) / n);
  const avgC = Math.round(sessionScores.reduce((s,x) => s + x.scores.clarity, 0) / n);
  const totalCriteria = sessionScores.reduce((s,x) => s + x.totalCriteria, 0);
  const metCriteria = sessionScores.reduce((s,x) => s + x.criteriaMet.length, 0);
  const criteriaPct = Math.round((metCriteria / Math.max(totalCriteria, 1)) * 100);
  const overall = Math.round((avgR + avgD + avgC) / 3);

  // Grade
  let grade, gradeClass;
  if (overall >= 8) { grade = 'Excellent'; gradeClass = 'excellent'; }
  else if (overall >= 6) { grade = 'Good'; gradeClass = 'good'; }
  else if (overall >= 4) { grade = 'Average'; gradeClass = 'average'; }
  else { grade = 'Needs Work'; gradeClass = 'poor'; }

  // Meta tags
  document.getElementById('summaryMeta').innerHTML = `
    <span class="summary-meta-tag">${roleName}</span>
    <span class="summary-meta-tag">${selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)} Level</span>
    <span class="summary-meta-tag">${selectedDomain.charAt(0).toUpperCase() + selectedDomain.slice(1)}</span>
    <span class="summary-meta-tag">${n} Questions</span>
  `;

  // Overall score
  document.getElementById('summaryOverall').innerHTML = `
    <div class="summary-big-score">${overall}/10</div>
    <div class="summary-grade ${gradeClass}">${grade} Performance</div>
    <p>${metCriteria} of ${totalCriteria} evaluation criteria met</p>
  `;

  // Breakdown bars
  document.getElementById('summaryBreakdown').innerHTML = `
    <h4>Score breakdown</h4>
    <div class="breakdown-row">
      <div class="breakdown-label"><span>Relevance</span><span>${avgR}/10</span></div>
      <div class="breakdown-bar"><div class="breakdown-bar-fill relevance" style="width:${avgR*10}%"></div></div>
    </div>
    <div class="breakdown-row">
      <div class="breakdown-label"><span>Depth</span><span>${avgD}/10</span></div>
      <div class="breakdown-bar"><div class="breakdown-bar-fill depth" style="width:${avgD*10}%"></div></div>
    </div>
    <div class="breakdown-row">
      <div class="breakdown-label"><span>Clarity</span><span>${avgC}/10</span></div>
      <div class="breakdown-bar"><div class="breakdown-bar-fill clarity" style="width:${avgC*10}%"></div></div>
    </div>
    <div class="breakdown-row">
      <div class="breakdown-label"><span>Criteria met</span><span>${criteriaPct}%</span></div>
      <div class="breakdown-bar"><div class="breakdown-bar-fill criteria" style="width:${criteriaPct}%"></div></div>
    </div>
  `;

  // Per-question cards
  document.getElementById('summaryQuestions').innerHTML = sessionScores.map((s, i) => {
    const avg = Math.round((s.scores.relevance + s.scores.depth + s.scores.clarity) / 3);
    const cls = avg >= 7 ? 'high' : avg >= 5 ? 'mid' : 'low';
    return `<div class="sq-card">
      <span class="sq-num">Q${i+1}</span>
      <span class="sq-question">${s.question}</span>
      <span class="sq-score ${cls}">${avg}/10</span>
    </div>`;
  }).join('');

  // Improvements
  const improvements = [];
  if (avgR < 6) improvements.push({text: 'Relevance: focus on domain-specific terminology and answer the question that was actually asked. Study the ideal answers to learn the expected concepts.'});
  if (avgD < 6) improvements.push({text: 'Depth: add examples, trade-offs, and real-world use cases. Aim for 30-60 words minimum.'});
  if (avgC < 6) improvements.push({text: 'Clarity: structure answers with numbered points, a framework like STAR, or clear sections, and use transition words.'});
  if (criteriaPct < 50) improvements.push({text: 'Evaluation criteria: many key points were missed. Review the ideal answers and practice addressing each criterion.'});
  const lowScoreQs = sessionScores.filter((s,i) => Math.round((s.scores.relevance + s.scores.depth + s.scores.clarity) / 3) < 5);
  if (lowScoreQs.length > 0) improvements.push({text: `${lowScoreQs.length} question(s) scored below average. Revisit the Concepts fold to strengthen weak areas.`});
  if (improvements.length === 0) improvements.push({text: 'No major weaknesses detected. Keep practicing to hold the level.'});

  document.getElementById('summaryImprovements').innerHTML = `<div class="improvement-list">${
    improvements.map(i => `<div class="improvement-item">${i.text}</div>`).join('')
  }</div>`;

  // Strengths
  const strengths = [];
  if (avgR >= 7) strengths.push({text: 'Strong relevance: answers address the questions directly with appropriate terminology.'});
  if (avgD >= 7) strengths.push({text: 'Good depth: explanations include examples and nuance.'});
  if (avgC >= 7) strengths.push({text: 'Clear communication: answers are well structured and easy to follow.'});
  if (criteriaPct >= 60) strengths.push({text: `${criteriaPct}% of evaluation criteria met, covering the points interviewers look for.`});
  const highScoreQs = sessionScores.filter((s,i) => Math.round((s.scores.relevance + s.scores.depth + s.scores.clarity) / 3) >= 7);
  if (highScoreQs.length > 0) strengths.push({text: `${highScoreQs.length} out of ${n} questions answered at a strong level.`});
  if (strengths.length === 0) strengths.push({text: 'Keep practicing to build strengths. Every session adds a fold.'});

  document.getElementById('summaryStrengths').innerHTML = `<div class="strength-list">${
    strengths.map(s => `<div class="strength-item">${s.text}</div>`).join('')
  }</div>`;

  // Save to history for dashboard
  performanceHistory.push({
    date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    role: roleName,
    score: overall,
    strengths: strengths.map(s => s.text),
    weaknesses: improvements.map(i => i.text)
  });
}

// ═══════════════════════════════════════════
//  Dashboard
// ═══════════════════════════════════════════
function updateDashboard() {
  // Resume progress
  const fields = ['r-name','r-email','r-phone','r-summary','r-degree','r-university','r-jobtitle','r-techskills','r-proj1name','r-github'];
  const filled = fields.filter(id => document.getElementById(id).value.trim()).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById('resumeProgress').style.width = pct + '%';
  document.getElementById('resumePercent').textContent = pct + '%';
  document.getElementById('resumeStatus').textContent = pct === 0 ? 'Not started yet' : pct < 100 ? 'In progress.' : 'Complete.';

  // Concepts reviewed (from studyPaths)
  let totalTopics = 0;
  Object.values(studyPaths).forEach(role => {
    role.path.forEach(level => { totalTopics += level.topics.length; });
  });
  document.getElementById('conceptsDone').textContent = reviewedCards.size;
  document.getElementById('conceptsTotal').textContent = totalTopics;
  const cPct = totalTopics > 0 ? Math.round((reviewedCards.size / totalTopics) * 100) : 0;
  document.getElementById('conceptsProgress').style.width = cPct + '%';
  document.getElementById('conceptsPercent').textContent = cPct + '%';

  // Interviews
  document.getElementById('interviewsDone').textContent = interviewCount;
  document.getElementById('interviewsProgress').style.width = Math.min(interviewCount * 20, 100) + '%';

  // Activities folded: card stacks reviewed, mock sessions, resume draft
  const activities = reviewedCards.size + interviewCount + (pct > 0 ? 1 : 0);
  document.getElementById('streakNum').textContent = activities;

  // Performance history only contains what this session actually recorded
  const history = performanceHistory;
  const avgInterview = history.length
    ? history.reduce((s, x) => s + x.score, 0) / history.length
    : 0;

  // Readiness: Resume 25% + Concepts 25% + Interview average 50%
  const readiness = Math.round((pct * 0.25) + (cPct * 0.25) + (avgInterview * 10 * 0.5));
  document.getElementById('readinessScore').textContent = readiness + '%';

  const meter = document.getElementById('readinessMeter');
  if (meter) {
    const fill = meter.querySelector('.readiness-meter-fill');
    if (fill) fill.style.width = readiness + '%';
    meter.dataset.level = readiness >= 80 ? 'high' : readiness >= 50 ? 'mid' : 'low';
  }

  const label = readiness >= 80 ? 'Interview ready.' :
    readiness >= 50 ? 'Almost there. Close the named gap.' :
    readiness >= 25 ? 'Folds forming. Keep adding to the sheet.' :
    'Start folding: a resume section, a card stack, or one mock.';
  document.getElementById('readinessLabel').textContent = label;

  // Render performance chart from real sessions
  const chart = document.getElementById('performanceChart');
  const dates = document.getElementById('performanceDates');
  chart.innerHTML = '';
  dates.innerHTML = '';

  if (history.length === 0) {
    chart.innerHTML = '<p class="chart-empty">No mock interviews yet. Complete one to start the line.</p>';
  } else {
    history.slice(-5).forEach(session => {
      const bar = document.createElement('div');
      bar.className = 'chart-bar-wrapper';
      bar.innerHTML = `
        <div class="chart-bar" style="height: ${session.score * 10}%" data-score="${session.score}/10"></div>
      `;
      chart.appendChild(bar);

      const dateSpan = document.createElement('span');
      dateSpan.textContent = session.date;
      dates.appendChild(dateSpan);
    });
  }

  // Strengths & Weaknesses from recorded sessions
  const sList = document.getElementById('strengthsList');
  const wList = document.getElementById('weaknessesList');

  const allS = [...new Set(history.flatMap(h => h.strengths))].slice(0, 4);
  const allW = [...new Set(history.flatMap(h => h.weaknesses))].slice(0, 4);

  sList.innerHTML = allS.length > 0 ? allS.map(s => `<li>${s.length > 40 ? s.substring(0, 40) + '...' : s}</li>`).join('') : '<li class="placeholder">Complete interviews to see strengths</li>';
  wList.innerHTML = allW.length > 0 ? allW.map(w => `<li>${w.length > 40 ? w.substring(0, 40) + '...' : w}</li>`).join('') : '<li class="placeholder">Complete interviews to see weaknesses</li>';
}

// ═══════════════════════════════════════════
//  Skill Gap Analysis & Study Plan
// ═══════════════════════════════════════════

// Role-based required skills database with topic mapping
const roleRequiredSkills = {
  'Frontend Developer': {
    core: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Responsive Design', 'Git'],
    recommended: ['Testing', 'Webpack', 'Performance', 'Accessibility', 'REST API', 'Figma', 'Node.js'],
    concepts: ['DOM', 'Virtual DOM', 'Closures', 'Promises', 'Event Loop', 'Component Lifecycle', 'State Management'],
    topicMap: {
      'HTML': 'HTML5 Semantics', 'CSS': 'CSS Fundamentals', 'JavaScript': 'JavaScript Basics',
      'React': 'React / Vue / Angular', 'TypeScript': 'TypeScript', 'Testing': 'Testing',
      'Performance': 'Performance Optimization', 'DOM': 'JavaScript Basics', 'Closures': 'JavaScript Basics'
    }
  },
  'Backend Developer': {
    core: ['Node.js', 'Python', 'Java', 'SQL', 'REST API', 'Database', 'Git'],
    recommended: ['Docker', 'AWS', 'Redis', 'GraphQL', 'CI/CD', 'Microservices', 'Authentication'],
    concepts: ['HTTP', 'ACID', 'Caching', 'Load Balancing', 'Message Queues', 'OAuth', 'ORM'],
    topicMap: {
      'Node.js': 'Node.js / Python / Java', 'SQL': 'Databases', 'REST API': 'HTTP & APIs',
      'Database': 'Databases', 'Authentication': 'Authentication', 'Docker': 'Caching & Queues',
      'Microservices': 'Microservices', 'Caching': 'Caching & Queues'
    }
  },
  'Data Scientist': {
    core: ['Python', 'SQL', 'Machine Learning', 'Statistics', 'Pandas', 'NumPy', 'Data Visualization'],
    recommended: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Deep Learning', 'NLP', 'Docker', 'Spark'],
    concepts: ['Regression', 'Classification', 'Neural Networks', 'Feature Engineering', 'Cross Validation', 'Bias-Variance'],
    topicMap: {
      'Python': 'Python for Data Science', 'Statistics': 'Statistics & Probability',
      'Machine Learning': 'Machine Learning', 'Data Visualization': 'Data Visualization',
      'Deep Learning': 'Deep Learning', 'MLOps': 'MLOps'
    }
  },
  'DevOps Engineer': {
    core: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform', 'Git'],
    recommended: ['Ansible', 'Jenkins', 'Prometheus', 'Grafana', 'Helm', 'Networking', 'Python'],
    concepts: ['IaC', 'Container Orchestration', 'Service Mesh', 'Blue-Green Deploy', 'Monitoring', 'DNS'],
    topicMap: {
      'Linux': 'Linux & Networking', 'Docker': 'Docker & Containers', 'Kubernetes': 'Kubernetes',
      'CI/CD': 'CI/CD Pipelines', 'AWS': 'Infrastructure as Code', 'Terraform': 'Infrastructure as Code'
    }
  },
  'Full Stack': {
    core: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'REST API'],
    recommended: ['TypeScript', 'Docker', 'MongoDB', 'GraphQL', 'Redis', 'AWS', 'Testing'],
    concepts: ['MVC', 'Authentication', 'Caching', 'WebSockets', 'Database Design', 'Deployment'],
    topicMap: {
      'HTML': 'HTML5 Semantics', 'React': 'React / Vue / Angular', 'Node.js': 'Node.js / Python / Java',
      'SQL': 'Databases', 'Authentication': 'Authentication', 'Caching': 'Caching & Queues'
    }
  },
  'Product Manager': {
    core: ['Product Strategy', 'User Research', 'Agile', 'Data Analysis', 'Roadmapping', 'Stakeholder Management'],
    recommended: ['SQL', 'A/B Testing', 'Wireframing', 'Jira', 'Analytics', 'Market Research', 'Go-to-Market'],
    concepts: ['Product-Market Fit', 'OKRs', 'KPIs', 'User Stories', 'Sprint Planning', 'Prioritization'],
    topicMap: {
      'User Research': 'Digital Marketing Basics', 'Data Analysis': 'Analytics & Metrics',
      'Agile': 'Growth Strategy', 'Product Strategy': 'Brand & Strategy'
    }
  }
};

function runSkillGapAnalysis() {
  const g = id => (document.getElementById(id)?.value || '').trim();

  // Gather resume data
  const resumeSkills = (g('r-techskills') + ',' + g('r-softskills')).toLowerCase().split(/[,;]+/).map(s => s.trim()).filter(s => s);
  const resumeJob = g('r-jobtitle').toLowerCase();
  const resumeDesc = (g('r-jobdesc') || '').toLowerCase();
  const resumeSummary = (g('r-summary') || '').toLowerCase();
  const resumeProjects = (g('r-proj1tech') + ' ' + g('r-proj2tech') + ' ' + g('r-proj1desc') + ' ' + g('r-proj2desc')).toLowerCase();
  const allResumeText = (resumeSkills.join(' ') + ' ' + resumeJob + ' ' + resumeDesc + ' ' + resumeSummary + ' ' + resumeProjects).toLowerCase();

  const hasResume = resumeSkills.length > 5; // Require some data
  const hasInterview = sessionScores.length > 0;

  // Detect target role from interview config or resume
  let targetRole = null;
  if (selectedRole !== null) {
    targetRole = Object.keys(interviewDB)[selectedRole];
  }
  if (!targetRole) {
    // Try to infer from resume job title
    const roleNames = Object.keys(roleRequiredSkills);
    for (const role of roleNames) {
      if (resumeJob.includes(role.toLowerCase().split(' ')[0])) {
        targetRole = role;
        break;
      }
    }
  }
  if (!targetRole) targetRole = 'Full Stack'; // Default fallback

  const reqs = roleRequiredSkills[targetRole] || roleRequiredSkills['Full Stack'];
  const allRequired = [...reqs.core, ...reqs.recommended];

  // Analyze skills
  const skillAnalysis = allRequired.map(skill => {
    const skillLow = skill.toLowerCase();
    const found = allResumeText.includes(skillLow) || 
                  resumeSkills.some(rs => rs.includes(skillLow) || skillLow.includes(rs));
    const partial = !found && (allResumeText.includes(skillLow.split(' ')[0]) || allResumeText.includes(skillLow.split('/')[0]?.toLowerCase()));
    return { skill, found, partial, isCore: reqs.core.includes(skill) };
  });

  const foundCount = skillAnalysis.filter(s => s.found).length;
  const partialCount = skillAnalysis.filter(s => s.partial).length;
  const coveragePct = Math.round(((foundCount + partialCount * 0.5) / allRequired.length) * 100);

  // Render
  document.getElementById('skillGapPlaceholder').style.display = 'none';
  document.getElementById('skillGapResults').style.display = 'block';

  document.getElementById('sgSources').innerHTML = `
    <span class="sg-source-tag ${hasResume ? 'active' : 'inactive'}">Resume ${hasResume ? 'added' : 'not added'}</span>
    <span class="sg-source-tag ${hasInterview ? 'active' : 'inactive'}">Interview ${hasInterview ? 'history' : 'not yet'}</span>
    <span class="sg-source-tag active">Goal · ${targetRole}</span>
    <span class="sg-source-tag active">Coverage · ${coveragePct}%</span>
  `;

  // Bars
  document.getElementById('sgSkillBars').innerHTML = skillAnalysis.map(s => {
    const pct = s.found ? 100 : s.partial ? 50 : 0;
    const cls = s.found ? 'high' : s.partial ? 'mid' : 'low';
    const statusText = s.found ? 'Have' : s.partial ? 'Partial' : 'Missing';
    return `<div class="sg-skill-row">
      <div class="sg-skill-label"><span>${s.skill}${s.isCore ? ' <em class="sg-core">Core</em>' : ''}</span><span class="sg-status ${s.found ? 'have' : s.partial ? 'partial' : 'missing'}">${statusText}</span></div>
      <div class="sg-skill-bar"><div class="sg-skill-bar-fill ${cls}" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');

  // Gap Summary
  let gapHTML = `<div class="sg-gap-item">Detected <strong>${foundCount}</strong> matching skills</div>`;
  const missingCore = skillAnalysis.filter(s => s.isCore && !s.found);
  if (missingCore.length > 0) {
    gapHTML += `<div class="sg-gap-item"><strong>Missing core skills:</strong> ${missingCore.map(s => s.skill).join(', ')}</div>`;
  }
  
  if (hasInterview) {
    const lowScores = sessionScores.filter(s => (s.scores.relevance + s.scores.depth + s.scores.clarity)/3 < 6);
    if (lowScores.length > 0) {
      gapHTML += `<div class="sg-gap-item">Performance gaps in <strong>${lowScores.length}</strong> topics</div>`;
    }
  }
  document.getElementById('sgGapSummary').innerHTML = gapHTML;

  // Study Plan
  const plan = [];
  
  // 1. Missing Core Skills
  missingCore.forEach(s => {
    plan.push({ name: s.skill, reason: 'Essential core skill missing from resume', priority: 'critical', topic: reqs.topicMap[s.skill] });
  });

  // 2. Interview Weaknesses
  if (hasInterview) {
    sessionScores.forEach(s => {
      const avg = (s.scores.relevance + s.scores.depth + s.scores.clarity)/3;
      if (avg < 6) {
        plan.push({ name: s.question.split(' ').slice(0,3).join(' ') + '...', reason: `Scored ${Math.round(avg)}/10 in mock interview`, priority: 'high' });
      }
    });
  }

  // 3. Recommended Skills
  skillAnalysis.filter(s => !s.isCore && !s.found).slice(0, 3).forEach(s => {
    plan.push({ name: s.skill, reason: 'Highly recommended for this career path', priority: 'medium', topic: reqs.topicMap[s.skill] });
  });

  // 4. Concepts
  reqs.concepts.slice(0, 2).forEach(c => {
    if (!allResumeText.includes(c.toLowerCase())) {
      plan.push({ name: c, reason: 'Key concept often tested in interviews', priority: 'medium', topic: reqs.topicMap[c] });
    }
  });

  document.getElementById('sgStudyPlan').innerHTML = plan.map((p, i) => `
    <div class="sg-plan-item">
      <div class="sg-plan-num">${i + 1}</div>
      <div class="sg-plan-body">
        <h5>${p.name}</h5>
        <p>${p.reason}</p>
      </div>
      <div class="sg-plan-actions">
        <span class="sg-plan-priority ${p.priority}">${p.priority}</span>
        ${p.topic ? `<button class="btn-sm" onclick="jumpToTopic('${targetRole}', '${p.topic}')">Study</button>` : ''}
      </div>
    </div>
  `).join('') || '<p>No gaps found. You are ready for the interview.</p>';
}

function jumpToTopic(roleName, topicName) {
  showSection('concepts');
  
  // Activate role
  const roleCards = document.querySelectorAll('.study-role-card');
  roleCards.forEach(card => {
    if (card.querySelector('.sr-name').textContent === roleName) card.click();
  });

  // Find and open topic
  setTimeout(() => {
    const topicCards = document.querySelectorAll('.topic-card');
    topicCards.forEach(card => {
      if (card.querySelector('.topic-card-name').textContent === topicName) {
        card.click();
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }, 100);
}

// ── AI Career Assistant (Chatbot) ──
function toggleAI() {
  document.getElementById('aiWindow').classList.toggle('active');
  if (document.getElementById('aiWindow').classList.contains('active')) {
    document.getElementById('aiInput').focus();
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatAIMessage(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

async function sendAIMessage() {
  const input = document.getElementById('aiInput');
  const query = input.value.trim();
  if (!query) return;

  addAIMessage(escapeHtml(query), 'user');
  input.value = '';

  const indicator = addAIMessage('<div class="typing-dots"><span></span><span></span><span></span></div>', 'bot typing');

  // Keep the typing indicator visible until the AI actually answers
  const [response] = await Promise.all([
    getAIResponse(query),
    new Promise(resolve => setTimeout(resolve, 700))
  ]);

  indicator.remove();
  addAIMessage(formatAIMessage(response), 'bot');
}

function addAIMessage(text, type) {
  const container = document.getElementById('aiMessages');
  if (!container) return;
  const msg = document.createElement('div');
  msg.className = `ai-msg ${type}`;
  msg.innerHTML = text;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  return msg;
}

async function getAIResponse(query) {
  const role = userProfile ? userProfile.role : 'candidate';
  const name = userProfile ? userProfile.name.split(' ')[0] : 'there';
  
  // Prepare context for the AI
  const context = {
    userName: name,
    targetRole: role,
    experience: userProfile ? userProfile.exp : 'unknown',
    currentSection: currentSection
  };

  try {
    // Same origin when served by Express; otherwise reach the local backend directly
    const apiUrl = window.location.port === '3000'
      ? '/api/chat'
      : 'http://127.0.0.1:3000/api/chat';

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: query, context: context })
    });

    if (!response.ok) {
      let detail = `HTTP ${response.status}`;
      try {
        const err = await response.json();
        const nested = typeof err.details === 'string'
          ? err.details
          : err.details?.error?.message || err.details?.message;
        detail = nested || err.error || detail;
      } catch (_) { /* keep status text */ }
      throw new Error(detail);
    }

    const data = await response.json();
    if (!data.response) throw new Error('AI provider returned an empty response');
    return data.response;

  } catch (error) {
    console.warn('PrepAI backend request failed, using offline fallback:', error);

    // Fallback Mock AI Logic (Keep this for when server is offline)
    const q = query.toLowerCase();
    const hint = `Server said: ${error.message}`;
    if (q.includes('resume') || q.includes('cv')) return `Hey ${name}, for a **${role}** role, your resume should emphasize projects that demonstrate problem-solving. (${hint})`;
    if (q.includes('hi') || q.includes('hello')) return `Hi ${name}! I couldn't reach the AI backend (${error.message}). Run \`npm start\`, then check http://localhost:3000/health and refresh.`;
    return `I see you're asking about "${query}". I couldn't reach the AI backend (${error.message}). Make sure the Node server is running with \`npm start\` at localhost:3000.`;
  }
}

// ═══════════════════════════════════════════
//  Init
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initConcepts();
  initRoles();
  
  // Check for existing session
  const loggedInAs = localStorage.getItem('prepai_logged_in_as');
  if (loggedInAs) {
    const saved = localStorage.getItem('prepai_user_' + loggedInAs);
    if (saved) {
      currentUser = JSON.parse(saved);
      userProfile = currentUser.profile;
      updateUIFromProfile();
      syncProfileWithApp();
      // Show logout button for active session
      document.getElementById('navLogoutBtn').style.display = 'flex';
      syncSidebarProfile();
    }
  }

  // URL Hash Navigation
  const hash = window.location.hash.substring(1).replace('sec-', '');
  if (hash) showSection(hash);
  else showSection('home');
});
