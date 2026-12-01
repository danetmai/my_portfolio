// Initialize Lucide icons
lucide.createIcons();

// Set current year in footer
const currentYearEl = document.getElementById('current-year');
if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
}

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

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        htmlEl.classList.toggle('dark');
        localStorage.setItem('theme', htmlEl.classList.contains('dark') ? 'dark' : 'light');
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Optional Portrait Photo Upload Preview (safe check if input exists)
const portraitInput = document.getElementById('portrait-upload');
const avatarFallback = document.getElementById('avatar-fallback');
const avatarPreviewImg = document.getElementById('avatar-preview-img');

if (portraitInput && avatarFallback && avatarPreviewImg) {
    portraitInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(event) {
            avatarPreviewImg.src = event.target.result;
            avatarPreviewImg.classList.remove('hidden');
            avatarFallback.classList.add('hidden');
            showToast('Portrait photo updated!');
        };
        reader.readAsDataURL(file);
    });
}

// Toast Notification Helper
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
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
            card.classList.add('is-visible');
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
        description: 'A boutique fragrance shopping website built to practice responsive e-commerce architecture, visual hierarchy, and intuitive product browsing.',
        highlights: [
            'Curated product showcase cards with fragrance notes and pricing',
            'Responsive grid layout optimized for mobile, tablet, and desktop viewports',
            'Interactive product filtering and shopping bag preview experience'
        ],
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        mockupHTML: `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-950 p-2">
        <img src="lumiere.jpg" alt="Lumière Perfume Website Screenshot" class="w-full max-h-80 object-contain rounded-xl mx-auto" />
      </div>
    `
    },
    cinema: {
        badge: 'University Web Project • 2025–2026',
        title: 'The Spoiler House Cinema — Movie Booking',
        description: 'An interactive movie ticket booking website designed to streamline showtime browsing and visual seat selection.',
        highlights: [
            'Now-showing movie cards with genre tags, runtime, and showtime slots',
            'Interactive auditorium seat map allowing users to toggle available seats',
            'Real-time ticket price calculation and booking summary feedback'
        ],
        stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM State Management'],
        mockupHTML: `
      <div class="rounded-2xl border border-slate-700 overflow-hidden bg-black p-2">
        <img src="cinema.jpg" alt="The Spoiler House Cinema Website Screenshot" class="w-full max-h-80 object-contain rounded-xl mx-auto" />
      </div>
    `
    },
    media: {
        badge: 'Campus Design & Video Production • 2025–Present',
        title: 'Event Posters & Campus Promotional Media',
        description: 'Visual communication and multimedia content creation supporting university clubs, cultural events, and student outreach at Kirirom Institute of Technology.',
        highlights: [
            'Designed eye-catching event posters using Canva with balanced typography and branding',
            'Filmed and edited campus life & academic program highlight videos using CapCut',
            'Collaborated with Event Nexus Club and university organizers to boost student engagement'
        ],
        stack: ['Canva', 'CapCut', 'Event Branding', 'Video Editing'],
        mockupHTML: `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 p-1.5">
          <img src="image1.jpg" alt="University Event Poster 1" class="w-full h-56 object-contain rounded-xl" />
        </div>
        <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 p-1.5">
          <img src="image2.jpg" alt="University Event Poster 2" class="w-full h-56 object-contain rounded-xl" />
        </div>
        <div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 p-1.5">
          <img src="image3.jpg" alt="Campus Promo 3" class="w-full h-56 object-contain rounded-xl" />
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
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Resume Modal Controls
function openResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Close modals when clicking backdrop
const projectModalEl = document.getElementById('project-modal');
if (projectModalEl) {
    projectModalEl.addEventListener('click', (e) => {
        if (e.target.id === 'project-modal') closeProjectModal();
    });
}

const resumeModalEl = document.getElementById('resume-modal');
if (resumeModalEl) {
    resumeModalEl.addEventListener('click', (e) => {
        if (e.target.id === 'resume-modal') closeResumeModal();
    });
}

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

// 2. Smooth Scroll Reveal Across Portfolio
const revealTargets = document.querySelectorAll(
    'section:not(:first-of-type) > div, ' +
    '.blue-glow-card, ' +
    '.project-card, ' +
    '.skill-card, ' +
    '#experience .relative.pl-6 > div, ' +
    '#education .relative.pl-6 > div'
);

revealTargets.forEach((el) => {
    el.classList.add('reveal-on-scroll');
    if (el.parentElement) {
        const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
        if (siblingIndex > 0 && siblingIndex < 6) {
            el.style.transitionDelay = `${siblingIndex * 80}ms`;
        }
    }
});

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.08 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// 3. Interactive Light-Blue Spotlight (Hover + Click/Tap)
document.querySelectorAll('.blue-glow-card').forEach((card) => {
    const updateSpotlight = (clientX, clientY) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
    };

    card.addEventListener('mousemove', (e) => {
        updateSpotlight(e.clientX, e.clientY);
    });

    card.addEventListener('pointerdown', (e) => {
        updateSpotlight(e.clientX, e.clientY);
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
    { threshold: 0.25 }
);

langBars.forEach((bar) => langObserver.observe(bar));