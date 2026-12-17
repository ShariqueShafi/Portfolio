document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const nextTheme = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', nextTheme);
            localStorage.setItem('portfolio-theme', nextTheme);
        });
    }

    // Mobile navigation toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Media page tabs
    const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
    const tabPanels = document.querySelectorAll('.tab-panel[data-panel]');
    if (tabBtns.length > 0) {
        tabBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-tab');
                tabBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
                tabPanels.forEach((panel) => {
                    panel.hidden = panel.getAttribute('data-panel') !== target;
                });
            });
        });
    }

    // Contact form: instant mailto + Gmail compose link + optional Netlify Forms POST
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const hp = contactForm.querySelector('input[name="bot-field"]');
            if (hp && hp.value.trim() !== '') {
                return;
            }
            const name = contactForm.querySelector('#name').value.trim();
            const email = contactForm.querySelector('#email').value.trim();
            const subject = contactForm.querySelector('#subject').value.trim() || 'Portfolio Inquiry';
            const message = contactForm.querySelector('#message').value.trim();
            const fullBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

            // Best-effort background submit to Netlify Forms if enabled
            if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
                const payload = new URLSearchParams({
                    'form-name': 'contact',
                    name,
                    email,
                    subject,
                    message
                });
                fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: payload.toString()
                }).catch(() => {});
            }

            const mailtoUrl = `mailto:shariqueshafi5@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=shariqueshafi5@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;

            window.location.href = mailtoUrl;
            formStatus.innerHTML = `Opening your email app. Using Gmail in browser? <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:600;">Click here to send via Gmail</a>.`;
        });
    }
});
