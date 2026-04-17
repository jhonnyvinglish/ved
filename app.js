// ═══════════════════════════════════════════
//  PrepAI — Application Logic
// ═══════════════════════════════════════════

// ── Navigation ──
let currentSection = 'home';

function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-' + name).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.section === name);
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
  if (name === 'home') animateCounters();
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ── Counter Animation ──
function animateCounters() {
  document.querySelectorAll('.stat-card .num').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();
    el.textContent = '0';

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString() + (target === 95 ? '%' : '+');
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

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
  document.getElementById('nextStepBtn').textContent = step < TOTAL_STEPS - 1 ? 'Next Step →' : '✨ Finish & Analyze';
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

  if (!(name || email || summary || degree || jobtitle || tech || p1name)) return;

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

  // Animate score
  const circle = document.getElementById('scoreCircle');
  const numEl = document.getElementById('atsScoreNum');
  const circumference = 327;
  circle.style.strokeDashoffset = circumference - (circumference * score / 100);
  let cur = 0;
  const scoreAnim = setInterval(() => {
    cur += 2;
    if (cur > score) { cur = score; clearInterval(scoreAnim); }
    numEl.textContent = cur;
  }, 20);
  document.getElementById('atsScoreLabel').textContent =
    score >= 80 ? '🟢 Excellent — your resume is well-optimized!' :
    score >= 50 ? '🟡 Good — a few improvements will boost your chances.' :
    '🔴 Needs work — follow the suggestions below.';

  // 2) Keyword Analysis
  if (targetRole && roleKeywords[targetRole]) {
    const kw = roleKeywords[targetRole];
    const found = kw.filter(k => text.includes(k.toLowerCase()));
    const missing = kw.filter(k => !text.includes(k.toLowerCase()));
    let kwHTML = '<div style="margin-bottom:8px;font-size:0.82rem;color:var(--text-secondary);">Found (' + found.length + '/' + kw.length + '):</div>';
    kwHTML += found.slice(0, 10).map(k => `<span class="keyword-tag found">✓ ${k}</span>`).join('');
    if (missing.length) {
      kwHTML += '<div style="margin-top:10px;margin-bottom:8px;font-size:0.82rem;color:var(--text-secondary);">Missing — consider adding:</div>';
      kwHTML += missing.slice(0, 8).map(k => `<span class="keyword-tag missing">+ ${k}</span>`).join('');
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
    verbHTML += '<div class="suggestion-item success">✅ Great — you\'re using strong verbs: <strong>' + usedVerbs.slice(0, 5).join(', ') + '</strong></div>';
  }
  if (usedVerbs.length < 3) {
    verbHTML += '<div class="suggestion-item warning">⚠ Try starting bullet points with: <strong>' + suggestVerbs.slice(0, 6).join(', ') + '</strong></div>';
  }
  if (!desc.trim()) verbHTML = '<div class="suggestion-item warning">⚠ Add experience/project descriptions to get verb analysis</div>';
  document.getElementById('actionVerbContent').innerHTML = verbHTML;

  // 4) Quantifiable Achievements
  const hasNumbers = /\d+%|\d+\+|\d+x|\$\d+|\d+k|\d+ (users|requests|customers|clients|team|projects|features)/.test(desc);
  let achHTML = '';
  if (hasNumbers) {
    achHTML += '<div class="suggestion-item success">✅ Great job including measurable results!</div>';
  } else if (desc.trim()) {
    achHTML += '<div class="suggestion-item warning">⚠ No quantifiable metrics detected. Try adding specific numbers.</div>';
  }
  achHTML += '<div class="suggestion-item">💡 Examples of strong metrics:<br>• "Reduced load time by <strong>40%</strong>"<br>• "Served <strong>10K+ daily</strong> users"<br>• "Increased revenue by <strong>$50K</strong>"<br>• "Led a team of <strong>5 engineers</strong>"</div>';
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
    `<div class="suggestion-item ${t.w ? 'warning' : ''}">${t.w ? '⚠' : '💡'} ${t.t}</div>`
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
  el.textContent = '✓ ' + verb;
  setTimeout(() => { el.classList.remove('copied'); el.textContent = verb; }, 1500);
}

function closeVerbModal() { document.getElementById('verbModal').style.display = 'none'; }

// ── Download Resume as PDF ──
function downloadResume() {
  const preview = document.getElementById('resumePreview');
  if (preview.querySelector('p[style*="padding-top:200px"]')) { alert('Please fill in your resume first!'); return; }
  const w = window.open('', '_blank');
  w.document.write(`<!DOCTYPE html><html><head><title>Resume</title><style>
    body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto;color:#1a1a2e;line-height:1.6;padding:20px;}
    h2{font-size:1.6rem;border-bottom:2px solid #7c3aed;padding-bottom:6px;margin-bottom:10px;}
    h3{font-size:0.9rem;color:#5a5a8a;text-transform:uppercase;letter-spacing:1.5px;border-bottom:1px solid #e5e5ee;padding-bottom:4px;margin-top:14px;margin-bottom:8px;}
    p,li{font-size:0.85rem;color:#3a3a5a;}.contact-line{text-align:center;color:#666;font-size:0.8rem;}
    .bullet-list{list-style:disc;padding-left:20px;}.skill-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;}
    .skill-tag{padding:3px 10px;background:#f0f0f8;color:#4a4a6a;border-radius:4px;font-size:0.78rem;}
    @media print{body{margin:20px;}}
  </style></head><body>${preview.innerHTML}</body></html>`);
  w.document.close();
  setTimeout(() => { w.print(); }, 500);
}

// ═══════════════════════════════════════════
//  Concept Revision — Flashcards
// ═══════════════════════════════════════════
const conceptData = {
  'Data Structures': [
    { q: 'What is the time complexity of searching in a balanced BST?', a: 'O(log n) — A balanced BST halves the search space at each step, similar to binary search.' },
    { q: 'What is the difference between a Stack and a Queue?', a: 'Stack follows LIFO (Last In, First Out) — think of a stack of plates. Queue follows FIFO (First In, First Out) — think of a line at a store.' },
    { q: 'What is a Hash Table?', a: 'A data structure that maps keys to values using a hash function. Average O(1) for insert, delete, and lookup. Collisions handled via chaining or open addressing.' },
    { q: 'What is a Linked List vs Array?', a: 'Arrays have O(1) access but O(n) insertion. Linked Lists have O(n) access but O(1) insertion at head. Arrays are cache-friendly; linked lists are not.' },
    { q: 'Explain a Heap data structure.', a: 'A complete binary tree where parent is greater (max-heap) or smaller (min-heap) than children. Used in priority queues. Insert and extract in O(log n).' },
  ],
  'Algorithms': [
    { q: 'What is Dynamic Programming?', a: 'A technique for solving problems by breaking them into overlapping subproblems and storing results (memoization or tabulation) to avoid redundant computation.' },
    { q: 'Explain the difference between BFS and DFS.', a: 'BFS explores level by level using a queue — good for shortest path. DFS goes deep first using a stack/recursion — good for topological sort, cycle detection.' },
    { q: 'What is the time complexity of Merge Sort?', a: 'O(n log n) in all cases. It divides the array in half (log n levels) and merges n elements at each level. Space: O(n).' },
    { q: 'What is a Greedy Algorithm?', a: 'Makes the locally optimal choice at each step hoping to find the global optimum. Works for problems with greedy-choice property and optimal substructure.' },
    { q: 'Explain Big O, Big Omega, and Big Theta.', a: 'Big O: upper bound (worst case). Big Omega: lower bound (best case). Big Theta: tight bound (average/exact growth rate).' },
  ],
  'System Design': [
    { q: 'What is CAP Theorem?', a: 'In a distributed system, you can only guarantee 2 of 3: Consistency (all nodes see same data), Availability (every request gets a response), Partition Tolerance (works despite network failures).' },
    { q: 'What is Load Balancing?', a: 'Distributing incoming traffic across multiple servers. Strategies: Round Robin, Least Connections, IP Hash. Tools: Nginx, HAProxy, AWS ELB.' },
    { q: 'Explain Database Sharding.', a: 'Splitting a large database into smaller, faster pieces (shards) across servers. Each shard holds a subset of data. Improves scalability but adds complexity.' },
    { q: 'What is a CDN?', a: 'Content Delivery Network — geographically distributed servers that cache content close to users. Reduces latency and server load. Examples: Cloudflare, Akamai.' },
    { q: 'What is the difference between SQL and NoSQL?', a: 'SQL: structured, relational, ACID compliant (PostgreSQL, MySQL). NoSQL: flexible schema, horizontal scaling, eventual consistency (MongoDB, Cassandra, Redis).' },
  ],
  'OOP Concepts': [
    { q: 'What are the 4 pillars of OOP?', a: 'Encapsulation (bundling data + methods), Abstraction (hiding complexity), Inheritance (reusing parent class), Polymorphism (same interface, different behavior).' },
    { q: 'What is the SOLID principle?', a: 'S: Single Responsibility, O: Open/Closed, L: Liskov Substitution, I: Interface Segregation, D: Dependency Inversion. Guides maintainable OOP design.' },
    { q: 'What is the difference between Abstract Class and Interface?', a: 'Abstract class can have implemented methods and state. Interface defines a contract with no implementation (in classic OOP). Use interfaces for "can-do", abstract for "is-a".' },
    { q: 'Explain Polymorphism with an example.', a: 'A method behaves differently based on the object. E.g., shape.area() — Circle calculates πr², Rectangle calculates l×w. Same method name, different implementations.' },
  ],
  'Web Development': [
    { q: 'What is the difference between REST and GraphQL?', a: 'REST: multiple endpoints, fixed data structure, over/under-fetching. GraphQL: single endpoint, client specifies exact data needed, reduces network calls.' },
    { q: 'What is CORS?', a: 'Cross-Origin Resource Sharing — a browser security mechanism that restricts web pages from making requests to a different domain unless the server explicitly allows it via headers.' },
    { q: 'Explain the Virtual DOM.', a: 'A lightweight copy of the real DOM kept in memory. When state changes, a new virtual DOM is created, diffed with the old one, and only changed nodes are updated in the real DOM.' },
    { q: 'What is JWT?', a: 'JSON Web Token — a compact, URL-safe token for securely transmitting information. Contains Header, Payload, Signature. Used for stateless authentication.' },
  ],
  'Behavioral': [
    { q: 'Tell me about a time you faced a conflict in a team.', a: 'Use STAR: Situation (describe context), Task (your responsibility), Action (what you did to resolve), Result (positive outcome). Be specific and honest.' },
    { q: 'Why should we hire you?', a: 'Connect your skills to their needs. Highlight: 1) Relevant experience, 2) Unique strengths, 3) Cultural fit, 4) Passion for the role. Be confident but authentic.' },
    { q: 'Describe a challenging project you completed.', a: 'Use STAR method. Emphasize: the technical challenge, your approach to solving it, collaboration involved, and measurable impact of the result.' },
  ]
};

let currentTopic = null;
let currentCardIndex = 0;
let reviewedCards = new Set();

function initConcepts() {
  const grid = document.getElementById('topicGrid');
  grid.innerHTML = '';
  Object.keys(conceptData).forEach(topic => {
    const chip = document.createElement('div');
    chip.className = 'topic-chip';
    chip.textContent = topic;
    chip.onclick = () => selectTopic(topic);
    grid.appendChild(chip);
  });
}

function selectTopic(topic) {
  currentTopic = topic;
  currentCardIndex = 0;
  document.querySelectorAll('.topic-chip').forEach(c => c.classList.toggle('active', c.textContent === topic));
  showCard();
}

function showCard() {
  if (!currentTopic) return;
  const cards = conceptData[currentTopic];
  const card = cards[currentCardIndex];
  document.getElementById('cardQuestion').textContent = card.q;
  document.getElementById('cardHint').textContent = '🔄 Click to reveal answer';
  document.getElementById('cardAnswer').textContent = card.a;
  document.getElementById('flashcard').classList.remove('flipped');
  document.getElementById('cardCounter').textContent = `Card ${currentCardIndex + 1} of ${cards.length}`;
  reviewedCards.add(currentTopic + '-' + currentCardIndex);
}

function flipCard() { if (currentTopic) document.getElementById('flashcard').classList.toggle('flipped'); }

function nextCard() {
  if (!currentTopic) return;
  currentCardIndex = (currentCardIndex + 1) % conceptData[currentTopic].length;
  showCard();
}

function prevCard() {
  if (!currentTopic) return;
  const len = conceptData[currentTopic].length;
  currentCardIndex = (currentCardIndex - 1 + len) % len;
  showCard();
}

// ═══════════════════════════════════════════
//  Mock Interview — Enhanced
// ═══════════════════════════════════════════
let selectedRole = null;
let selectedLevel = null;
let selectedDomain = 'mixed';
let interviewQIndex = 0;
let interviewCount = 0;
let currentQuestions = [];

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
    btn.textContent = `Start ${roleName} Interview`;
  }
}

function initRoles() {
  const grid = document.getElementById('roleGrid');
  grid.innerHTML = '';
  Object.entries(interviewDB).forEach(([name, data], i) => {
    const card = document.createElement('div');
    card.className = 'role-card';
    card.innerHTML = `<div class="role-icon">${data.icon}</div><h4>${name}</h4>`;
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

  const roleName = Object.keys(interviewDB)[selectedRole];
  const role = interviewDB[roleName];
  document.getElementById('interviewSetup').style.display = 'none';
  document.getElementById('interviewChat').style.display = 'block';
  document.getElementById('interviewRole').textContent = role.icon + ' ' + roleName;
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
    addMsg('ai', `🎉 **Interview Complete!** You answered all ${currentQuestions.length} questions.\n\n💡 Review the feedback panel on the right for each question's ideal answer and evaluation.\n\nClick "End Interview" to return.`);
    interviewCount++;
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
    const prefix = interviewQIndex === 0 ? `Let's begin! Here's your first question:\n\n` : '';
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
    const emoji = avgScore >= 8 ? '🟢' : avgScore >= 5 ? '🟡' : '🔴';
    addMsg('ai', `${emoji} **Score: ${avgScore}/10** — Check the feedback panel for detailed analysis, ideal answer, and evaluation criteria. →`);

    // Update feedback panel
    showFeedbackPanel(text, q, scores);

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
    <div class="fb-section-title">💬 Feedback</div>
    <div class="fb-section-body">${fbText}
    ${tips.length ? '<ul>' + tips.map(t => `<li>${t}</li>`).join('') + '</ul>' : ''}</div>
  `;

  // Ideal answer
  document.getElementById('fbIdealAnswer').innerHTML = `
    <div class="fb-section-title">✅ Ideal Answer</div>
    <div class="fb-ideal">${question.ideal}</div>
  `;

  // Evaluation criteria
  const criteriaHTML = question.criteria.map(c => {
    const met = scores.criteriaMet.includes(c);
    return `<li><span class="fb-criteria-icon">${met ? '✅' : '❌'}</span>${c}</li>`;
  }).join('');

  document.getElementById('fbCriteria').innerHTML = `
    <div class="fb-section-title">📋 Evaluation Criteria (${scores.criteriaMet.length}/${question.criteria.length} met)</div>
    <ul class="fb-criteria-list">${criteriaHTML}</ul>
  `;
}

function addMsg(type, text) {
  const div = document.createElement('div');
  div.className = 'chat-msg ' + type;
  div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  document.getElementById('chatArea').appendChild(div);
  scrollChat();
}

function scrollChat() {
  const area = document.getElementById('chatArea');
  area.scrollTop = area.scrollHeight;
}

function endInterview() {
  document.getElementById('interviewChat').style.display = 'none';
  document.getElementById('interviewSetup').style.display = 'block';
  selectedRole = null;
  selectedLevel = null;
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.level-chip').forEach(c => c.classList.remove('active'));
  const btn = document.getElementById('startInterviewBtn');
  btn.disabled = true;
  btn.textContent = 'Select a Role to Begin';
}

// ═══════════════════════════════════════════
//  Dashboard
// ═══════════════════════════════════════════
function updateDashboard() {
  // Streak (simulated)
  const streak = Math.max(1, Math.floor(Math.random() * 7) + 1);
  document.getElementById('streakNum').textContent = streak;

  // Resume progress
  const fields = ['r-name','r-email','r-phone','r-summary','r-degree','r-university','r-jobtitle','r-techskills','r-proj1name','r-github'];
  const filled = fields.filter(id => document.getElementById(id).value.trim()).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById('resumeProgress').style.width = pct + '%';
  document.getElementById('resumePercent').textContent = pct + '%';
  document.getElementById('resumeStatus').textContent = pct === 0 ? 'Not started yet' : pct < 100 ? 'In progress...' : 'Complete! ✅';

  // Concepts
  const totalCards = Object.values(conceptData).reduce((s, a) => s + a.length, 0);
  document.getElementById('conceptsDone').textContent = reviewedCards.size;
  document.getElementById('conceptsTotal').textContent = totalCards;
  const cPct = totalCards > 0 ? Math.round((reviewedCards.size / totalCards) * 100) : 0;
  document.getElementById('conceptsProgress').style.width = cPct + '%';
  document.getElementById('conceptsPercent').textContent = cPct + '%';

  // Interviews
  document.getElementById('interviewsDone').textContent = interviewCount;
  document.getElementById('interviewsProgress').style.width = Math.min(interviewCount * 20, 100) + '%';
}

// ═══════════════════════════════════════════
//  Init
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initConcepts();
  initRoles();
  animateCounters();
  // Trigger home fade-ups
  setTimeout(() => {
    document.querySelectorAll('#sec-home .fade-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 100);
    });
  }, 300);
});
