// ===== Sample posts data (10 posts)
const posts = [
  {id:1,cat:'suicide',title:'Why Students Commit Suicide — Real Reasons & Solutions',excerpt:'Root causes, warning signs and practical steps for students & parents.',content:`<h3>Overview</h3><p>Academic pressure, mental health issues, family expectations and isolation are common causes. This article covers signs, immediate actions and long-term help.</p><h3>What to do now</h3><ul><li>Talk to a trusted person</li><li>Contact helpline</li><li>Seek professional counseling</li></ul>`},
  {id:2,cat:'parents',title:'How Parents Can Reduce Pressure on Children',excerpt:'Simple communication habits parents can adopt to reduce stress.',content:'<p>Listen more, compare less, support their choices and encourage open conversations.</p>'},
  {id:3,cat:'career',title:"Marks Don\'t Define You — Inspiring Stories",excerpt:'Stories of successful people who were average students.',content:'<p>Examples and interviews showing skills vs marks.</p>'},
  {id:4,cat:'mental',title:"Student Mental Health — Signs You Shouldn\'t Ignore",excerpt:'Recognising depression, anxiety and burnout early.',content:'<p>Checklist of signs and first-aid steps.</p>'},
  {id:5,cat:'career',title:'How to Prepare for Exams Without Stress',excerpt:'Practical study plan, time management and Pomodoro technique.',content:'<p>Step-by-step 7-day plan for last-minute revision.</p>'},
  {id:6,cat:'mental',title:'Why Talking About Mental Health is Important',excerpt:'Destigmatizing therapy and asking for help.',content:'<p>How to find low-cost counseling and online resources.</p>'},
  {id:7,cat:'parents',title:"Parents\' Top 5 Mistakes That Hurt Students",excerpt:'Common parenting mistakes and how to fix them.',content:'<p>Actionable tips for corrective behavior.</p>'},
  {id:8,cat:'suicide',title:'What To Do If A Friend Is Suicidal',excerpt:'Immediate steps to help, dos and don\'ts.',content:'<p>How to respond, when to escalate to professionals.</p>'},
  {id:9,cat:'career',title:'Career Guidance for Confused Students',excerpt:'Short tests and real steps to pick a career.',content:'<p>How to try skills before committing—internships, micro-projects.</p>'},
  {id:10,cat:'mental',title:"Digital Distraction — Social Media\'s Effect On Students",excerpt:'Reduce FOMO & increase focus with practical habits.',content:'<p>Daily routines and app-based solutions.</p>'}
];

// ===== Elements
const postsGrid = document.getElementById('postsGrid');
const postModal = document.getElementById('postModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const modalMeta = document.getElementById('modalMeta');

// ===== Render cards
function renderPosts(filter='all', query=''){
  postsGrid.innerHTML = '';
  const dataset = posts.filter(p => (filter==='all' || p.cat===filter) && (p.title+p.excerpt+p.content).toLowerCase().includes(query));
  if (!dataset.length){
    postsGrid.innerHTML = '<div class="card"><strong>No results found.</strong></div>';
    return;
  }
  dataset.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.excerpt}</p>
      <div class="meta"><small class="muted">Category: ${p.cat}</small></div>
      <div class="actions">
        <button class="btn" data-read="${p.id}">Read More</button>
        <button class="btn success" data-save="${p.id}">Save Offline</button>
      </div>
    `;
    postsGrid.appendChild(card);
  });
}

// ===== Initial render
renderPosts();

// ===== Category chips
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    chip.classList.add('active');
    const cat = chip.getAttribute('data-cat');
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    renderPosts(cat, q);
    window.scrollTo({top: document.getElementById('topics').offsetTop - 60, behavior:'smooth'});
  });
});

// ===== Search
document.getElementById('searchBtn').addEventListener('click', () => {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const active = document.querySelector('.chip.active')?.getAttribute('data-cat') || 'all';
  renderPosts(active, q);
});

// ===== Card actions (Read More + Save Offline)
postsGrid.addEventListener('click', (e) => {
  const readId = e.target.getAttribute('data-read');
  const saveId = e.target.getAttribute('data-save');

  if (readId){
    const p = posts.find(x => x.id === +readId);
    if (p){
      modalTitle.textContent = p.title;
      modalContent.innerHTML = p.content;
      modalMeta.textContent = `Category: ${p.cat}`;
      postModal.classList.add('show');
    }
  }

  if (saveId){
    const id = +saveId;
    const saved = JSON.parse(localStorage.getItem('savedPosts') || '[]');
    if (!saved.includes(id)){
      saved.push(id);
      localStorage.setItem('savedPosts', JSON.stringify(saved));
      alert('Saved for offline reading!');
    } else {
      alert('Already saved.');
    }
  }
});

// ===== Modal controls
document.getElementById('closeModal').addEventListener('click', () => postModal.classList.remove('show'));
document.getElementById('shareBtn').addEventListener('click', () => {
  const id = posts.find(p => p.title === modalTitle.textContent)?.id;
  const link = location.href.split('#')[0] + '#post-' + id;
  navigator.clipboard?.writeText(link).then(()=>alert('Link copied to clipboard'));
});

// ===== Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? '' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
});

// ===== Contact form save + draft
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const fm = new FormData(e.target);
  const obj = { name: fm.get('name'), email: fm.get('email'), message: fm.get('message'), time: new Date().toISOString() };
  const msgs = JSON.parse(localStorage.getItem('contacts') || '[]');
  msgs.push(obj);
  localStorage.setItem('contacts', JSON.stringify(msgs));
  alert('Thank you — message saved locally (demo).');
  e.target.reset();
});
document.getElementById('saveDraft').addEventListener('click', () => {
  const fm = document.getElementById('contactForm');
  const data = { name: fm.name.value, email: fm.email.value, message: fm.message.value, time: new Date().toISOString() };
  localStorage.setItem('contactDraft', JSON.stringify(data));
  alert('Draft saved locally.');
});

// ===== Helplines
document.getElementById('openHelplines').addEventListener('click', () => {
  const list = `International helplines:
- Befrienders Worldwide: https://www.befrienders.org/
- Samaritans (UK): +44 8457 90 90 90

Local (Pakistan): 042-35761999`;
  alert(list);
});

// ===== Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ===== SEO keyword meta injection
document.querySelector('head').insertAdjacentHTML('beforeend', '<meta name="robots" content="index,follow">');
