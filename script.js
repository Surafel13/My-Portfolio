/* Portfolio – Surafel Tesfaye. Vanilla JS; each feature is a small independent function. */
(() => {
    'use strict';
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const store = {
        get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* unavailable */ } }
    };

    /* Project data: add a `demo` URL to any entry and its card shows a "Live demo" button
       instead of the "Source Code Only" panel. */
    const PROJECTS = [
        {
            title: 'Job Portal Application', kind: 'Full-stack web app',
            description: 'A job board that connects job seekers and employers. Candidates can browse and apply for openings, while employers post and manage listings.',
            tags: ['React.js', 'Node.js', 'MongoDB'],
            repo: 'https://github.com/Surafel13/Job-Portal-Application',
            panel: 'linear-gradient(135deg,#6d4aff,#a855f7)'
        },
        {
            title: 'Sheger Shop', kind: 'E-commerce web app',
            description: 'An online shopping platform with product browsing, a shopping cart and an order flow, designed to be responsive and easy to use on any device.',
            tags: ['JavaScript', 'Node.js', 'MySQL'],
            repo: 'https://github.com/Surafel13/Online-Shopping-web-application-',
            panel: 'linear-gradient(135deg,#ff5d8f,#ff8a5c)'
        },
        {
            title: 'BirrFlow', kind: 'Expense tracker mobile app',
            description: 'A mobile app for tracking daily income and expenses in birr, so users can see where their money goes and stay on top of their budget.',
            tags: ['React Native', 'JavaScript'],
            repo: 'https://github.com/Surafel13/Expense-tracker-mobile-app',
            panel: 'linear-gradient(135deg,#0ea5a4,#8b6cff)'
        }
    ];

    const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"></use></svg>`;
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* Reusable project card */
    function projectCard(p) {
        const media = p.demo
            ? `<a class="panel" href="${p.demo}" target="_blank" rel="noopener noreferrer" style="--panel-bg:${p.panel}" aria-label="Live demo of ${esc(p.title)} (opens in a new tab)">${icon('arrow')}<span class="panel-title">Live demo</span></a>`
            : `<div class="panel" style="--panel-bg:${p.panel}">${icon('code')}<span class="panel-title">Source Code Only</span><span class="panel-sub">No live demo yet. Explore the full code on GitHub.</span></div>`;
        const demoBtn = p.demo
            ? `<a class="btn btn-primary btn-sm" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live demo ${icon('arrow')}</a>` : '';
        return `<article class="project">${media}
      <div class="p-body">
        <h3>${esc(p.title)}</h3><p class="p-kind">${esc(p.kind)}</p>
        <p>${esc(p.description)}</p>
        <ul class="tags" aria-label="Technologies used">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="p-actions">${demoBtn}
          <a class="btn ${p.demo ? 'btn-ghost' : 'btn-primary'} btn-sm" href="${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="Source code of ${esc(p.title)} on GitHub (opens in a new tab)">${icon('github')} GitHub</a>
        </div>
      </div></article>`;
    }

    function initProjects() {
        const list = $('#projects-list');
        if (!list) return;
        list.innerHTML = PROJECTS.map(projectCard).join('');
        const buttons = $$('.view-btn');
        const setView = (view) => {
            list.dataset.view = view;
            buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
        };
        const saved = store.get('projects-view');
        setView(saved === 'list' ? 'list' : 'grid');
        buttons.forEach((b) => b.addEventListener('click', () => {
            setView(b.dataset.view);
            store.set('projects-view', b.dataset.view);
        }));
    }

    function initTheme() {
        const toggle = $('#theme-toggle');
        const meta = $('meta[name="theme-color"]');
        if (!toggle) return;
        const apply = (t) => {
            root.setAttribute('data-theme', t);
            toggle.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
            if (meta) meta.setAttribute('content', t === 'light' ? '#f8f6ff' : '#0e0a1f');
        };
        apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
        toggle.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            apply(next); store.set('theme', next);
        });
        matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
            if (!store.get('theme')) apply(e.matches ? 'light' : 'dark');
        });
    }

    function initNavigation() {
        const header = $('#site-header'), toggle = $('#nav-toggle'), list = $('#primary-nav');
        if (!header || !toggle || !list) return;
        const setOpen = (open) => {
            list.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            document.body.classList.toggle('nav-open', open);
        };
        toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
        $$('a', list).forEach((a) => a.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
        });
        document.addEventListener('click', (e) => {
            if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(e.target)) setOpen(false);
        });
        matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
        let ticking = false;
        const update = () => { header.classList.toggle('is-scrolled', scrollY > 8); ticking = false; };
        addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
        update();
    }

    function initActiveLink() {
        const links = $$('.nav-list a');
        const sections = links.map((l) => $(l.getAttribute('href'))).filter(Boolean);
        if (!sections.length || !('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                links.forEach((l) => {
                    const cur = l.getAttribute('href') === `#${en.target.id}`;
                    l.classList.toggle('active', cur);
                    cur ? l.setAttribute('aria-current', 'location') : l.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach((s) => io.observe(s));
    }

    /* One observer reveals the skill bars and the About block when scrolled into view */
    function initReveal() {
        const targets = $$('#skills-list, .reveal');
        if (!('IntersectionObserver' in window) || reduced.matches) {
            targets.forEach((t) => t.classList.add('is-visible')); return;
        }
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); } });
        }, { threshold: 0.2 });
        targets.forEach((t) => io.observe(t));
    }

    function initContactForm() {
        const form = $('#contact-form');
        if (!form) return;
        const button = $('#submit-btn', form), label = $('.btn-label', button), status = $('#form-status');
        const endpoint = form.dataset.ajaxEndpoint, idle = label.textContent;
        const reset = () => setTimeout(() => { label.textContent = idle; button.removeAttribute('data-state'); button.disabled = false; }, 3000);
        const setStatus = (msg, type) => {
            status.textContent = msg;
            status.classList.remove('is-success', 'is-error');
            if (type) status.classList.add(`is-${type}`);
        };
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            label.textContent = 'Sending...'; button.disabled = true; setStatus('', null);
            try {
                const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
                const out = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(out.message || 'Failed to send message');
                label.textContent = 'Message sent!'; button.dataset.state = 'success';
                setStatus('Thanks for reaching out. Your message has been sent.', 'success');
                form.reset();
            } catch (err) {
                console.error(err);
                label.textContent = 'Error. Try again'; button.dataset.state = 'error';
                setStatus('Your message could not be sent. Please try again or email me directly.', 'error');
            }
            reset();
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initTheme(); initNavigation(); initActiveLink(); initProjects(); initReveal(); initContactForm();
        const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
    });
})();
