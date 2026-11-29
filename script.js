// Initialize Lucide icons
lucide.createIcons();

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Theme Toggle (Light / Dark Mode)
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

if (
  localStorage.getItem('theme') === 'dark' ||
  (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
  htmlEl.classList.add('dark');
} else {
  htmlEl.classList.remove('dark');
}

themeToggleBtn.addEventListener('click', () => {
  htmlEl.classList.toggle('dark');
  localStorage.setItem('theme', htmlEl.classList.contains('dark') ? 'dark' : 'light');
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Optional Portrait Photo Upload Preview
const portraitInput = document.getElementById('portrait-upload');
const avatarFallback = document.getElementById('avatar-fallback');
const avatarPreviewImg = document.getElementById('avatar-preview-img');

portraitInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (event) {
    avatarPreviewImg.src = event.target.result;
    avatarPreviewImg.classList.remove('hidden');
    avatarFallback.classList.add('hidden');
    showToast('Portrait photo updated!');
  };
  reader.readAsDataURL(file);
});

// Toast Notification Helper
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className =
    'pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-xl border border-slate-700 dark:border-slate-200 transition-all duration-300';
  toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// Clipboard Copy Helper (using execCommand fallback for iFrame safety)
function copyText(text, successMsg) {
  try {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast(successMsg || 'Copied to clipboard!');
  } catch (err) {
    showToast('Unable to copy automatically.');
  }
}

// Project Category Filter
function filterProjects(category) {
  const cards = document.querySelectorAll('.project-card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach((btn) => {
    if (btn.dataset.filter === category) {
      btn.classList.add('bg-brand-600', 'text-white');
      btn.classList.remove('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-800');
    } else {
      btn.classList.remove('bg-brand-600', 'text-white');
      btn.classList.add('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-800');
    }
  });

  cards.forEach((card) => {
    if (category === 'all' || card.dataset.category === category) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// Interactive Project Details Modal Data & Logic
const projectDetails = {
  lumiere: {
    badge: 'University Web Project • 2025–2026',
    title: 'Lumière Perfume — E-Commerce Storefront',
    description:
      'A boutique fragrance shopping website built to practice responsive e-commerce architecture, visual hierarchy, and intuitive product browsing.',
    highlights: [
      'Curated product showcase cards with fragrance notes and pricing',
      'Responsive grid layout optimized for mobile, tablet, and desktop viewports',
      'Interactive product filtering and shopping bag preview experience'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    mockupHTML: `
      <div class="rounded-2xl border border-rose-200 dark:border-slate-700 overflow-hidden bg-stone-50 dark:bg-slate-950 p-4 space-y-3">
        <div class="flex items-center justify-between border-b border-stone-200 dark:border-slate-800 pb-2.5">
          <span class="font-display font-bold text-sm tracking-widest text-rose-900 dark:text-rose-300">LUMIÈRE PERFUME</span>
          <div class="flex items-center gap-3 text-xs text-slate-500">
            <span>Collection</span>
            <span>Bestsellers</span>
            <span class="px-2.5 py-1 rounded-full bg-rose-600 text-white font-semibold">Bag (2)</span>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 text-center space-y-1">
            <div class="w-10 h-12 mx-auto rounded-lg bg-rose-100 dark:bg-rose-950 flex items-center justify-center text-rose-600 font-bold text-xs">50ml</div>
            <div class="font-semibold text-xs text-slate-900 dark:text-white">Rose Velours</div>
            <div class="text-[11px] text-slate-500">Floral &amp; Musk &bull; $68</div>
          </div>
          <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 text-center space-y-1">
            <div class="w-10 h-12 mx-auto rounded-lg bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 font-bold text-xs">100ml</div>
            <div class="font-semibold text-xs text-slate-900 dark:text-white">Ambre Doré</div>
            <div class="text-[11px] text-slate-500">Warm Vanilla &bull; $85</div>
          </div>
          <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 text-center space-y-1">
            <div class="w-10 h-12 mx-auto rounded-lg bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 font-bold text-xs">50ml</div>
            <div class="font-semibold text-xs text-slate-900 dark:text-white">Brise Blanche</div>
            <div class="text-[11px] text-slate-500">Fresh Citrus &bull; $62</div>
          </div>
        </div>
      </div>
    `
  },
  cinema: {
    badge: 'University Web Project • 2025–2026',
    title: 'The Spoiler House Cinema — Movie Booking',
    description:
      'An interactive movie ticket booking website designed to streamline showtime browsing and visual seat selection.',
    highlights: [
      'Now-showing movie cards with genre tags, runtime, and showtime slots',
      'Interactive auditorium seat map allowing users to toggle available seats',
      'Real-time ticket price calculation and booking summary feedback'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM State Management'],
    mockupHTML: `
      <div class="rounded-2xl border border-slate-700 overflow-hidden bg-slate-900 text-white p-4 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <span class="font-display font-bold text-sm text-amber-400">THE SPOILER HOUSE CINEMA</span>
          <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-600">Hall 02 &bull; 19:30</span>
        </div>
        <div class="text-center space-y-2">
          <div class="w-3/4 mx-auto h-1.5 rounded-full bg-gradient-to-r from-transparent via-indigo-400 to-transparent"></div>
          <div class="text-[10px] uppercase tracking-widest text-slate-400">Cinema Screen</div>
          <div id="demo-seat-grid" class="flex flex-wrap justify-center gap-2 pt-2 max-w-xs mx-auto">
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat w-7 h-7 rounded-lg bg-slate-700 hover:bg-indigo-500 text-[10px] font-bold transition">A1</button>
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat selected w-7 h-7 rounded-lg bg-indigo-600 text-[10px] font-bold transition">A2</button>
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat selected w-7 h-7 rounded-lg bg-indigo-600 text-[10px] font-bold transition">A3</button>
            <button type="button" disabled class="w-7 h-7 rounded-lg bg-rose-900/60 text-rose-300 text-[10px] font-bold cursor-not-allowed">A4</button>
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat w-7 h-7 rounded-lg bg-slate-700 hover:bg-indigo-500 text-[10px] font-bold transition">B1</button>
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat w-7 h-7 rounded-lg bg-slate-700 hover:bg-indigo-500 text-[10px] font-bold transition">B2</button>
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat w-7 h-7 rounded-lg bg-slate-700 hover:bg-indigo-500 text-[10px] font-bold transition">B3</button>
            <button type="button" onclick="toggleDemoSeat(this)" class="demo-seat w-7 h-7 rounded-lg bg-slate-700 hover:bg-indigo-500 text-[10px] font-bold transition">B4</button>
          </div>
          <p id="demo-seat-status" class="text-xs text-indigo-300 pt-1">Click seats above to test interactive selection (2 selected &bull; $12.00)</p>
        </div>
      </div>
    `
  },
  media: {
    badge: 'Campus Design & Video Production • 2025–Present',
    title: 'Event Posters & Campus Promotional Media',
    description:
      'Visual communication and multimedia content creation supporting university clubs, cultural events, and student outreach at Kirirom Institute of Technology.',
    highlights: [
      'Designed eye-catching event posters using Canva with balanced typography and branding',
      'Filmed and edited campus life & academic program highlight videos using CapCut',
      'Collaborated with Event Nexus Club and university organizers to boost student engagement'
    ],
    stack: ['Canva', 'CapCut', 'Event Branding', 'Video Editing'],
    mockupHTML: `
      <div class="rounded-2xl border border-teal-200 dark:border-slate-700 bg-teal-50/60 dark:bg-slate-950 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
          <span class="text-[11px] font-bold text-teal-600 dark:text-teal-400">Canva Graphic Design</span>
          <h4 class="font-bold text-sm text-slate-900 dark:text-white">University Activity Posters</h4>
          <p class="text-xs text-slate-500 dark:text-slate-400">Clear event schedules, speaker highlights, and engaging social media visuals.</p>
        </div>
        <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
          <span class="text-[11px] font-bold text-brand-600 dark:text-brand-400">CapCut Video Editing</span>
          <h4 class="font-bold text-sm text-slate-900 dark:text-white">Campus Promo Reels</h4>
          <p class="text-xs text-slate-500 dark:text-slate-400">Short-form videos showcasing student life, cultural exchanges, and IT programs.</p>
        </div>
      </div>
    `
  }
};

function toggleDemoSeat(btn) {
  btn.classList.toggle('selected');
  if (btn.classList.contains('selected')) {
    btn.classList.remove('bg-slate-700');
    btn.classList.add('bg-indigo-600');
  } else {
    btn.classList.add('bg-slate-700');
    btn.classList.remove('bg-indigo-600');
  }
  const count = document.querySelectorAll('#demo-seat-grid .selected').length;
  const statusEl = document.getElementById('demo-seat-status');
  if (statusEl) {
    statusEl.textContent = `Interactive preview: ${count} seat(s) selected • $${(count * 6).toFixed(2)}`;
  }
}

function openProjectModal(key) {
  const data = projectDetails[key];
  if (!data) return;

  document.getElementById('modal-project-badge').textContent = data.badge;
  document.getElementById('modal-project-title').textContent = data.title;

  const body = document.getElementById('modal-project-body');
  body.innerHTML = `
    <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${data.description}</p>
    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">Interactive UI / Concept Preview</h4>
      ${data.mockupHTML}
    </div>
    <div>
      <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Key Highlights</h4>
      <ul class="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
        ${data.highlights.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </div>
    <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
      ${data.stack.map((tech) => `<span class="px-3 py-1 rounded-xl text-xs font-semibold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300">${tech}</span>`).join('')}
    </div>
  `;

  const modal = document.getElementById('project-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Resume Modal Controls
function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeResumeModal() {
  const modal = document.getElementById('resume-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Close modals when clicking backdrop
document.getElementById('project-modal').addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') closeProjectModal();
});
document.getElementById('resume-modal').addEventListener('click', (e) => {
  if (e.target.id === 'resume-modal') closeResumeModal();
});

// Contact Form Submission Handler
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  showToast(`Thank you, ${name}! Your message has been sent to Mai Danet.`);
  e.target.reset();
});

// 1. Top Scroll Progress Indicator
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener(
  'scroll',
  () => {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  },
  { passive: true }
);

// 2. Smooth Scroll Reveal Observer
const revealTargets = document.querySelectorAll('section:not(:first-of-type) > div, .project-card, .skill-card');
revealTargets.forEach((el) => el.classList.add('reveal-on-scroll'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// 3. Interactive Light-Blue Spotlight Across Portfolio Cards
document.querySelectorAll('.blue-glow-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// 4. Animate Language Bars on Scroll
const langBars = document.querySelectorAll('.lang-bar-fill');
const langObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.width;
        langObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.4 }
);

langBars.forEach((bar) => langObserver.observe(bar));
