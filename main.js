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

    // Contact form: AJAX submit via FormSubmit with mailto fallback
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const hp = contactForm.querySelector('input[name="bot-field"]');
            if (hp && hp.value.trim() !== '') {
                return;
            }
            const name = contactForm.querySelector('#name').value.trim();
            const email = contactForm.querySelector('#email').value.trim();
            const subject = contactForm.querySelector('#subject').value.trim();
            const message = contactForm.querySelector('#message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (submitBtn) submitBtn.disabled = true;
            formStatus.textContent = 'Sending message...';

            try {
                const res = await fetch('https://formsubmit.co/ajax/shariqueshafi5@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        _subject: subject || 'Portfolio Contact',
                        message
                    })
                });
                if (res.ok) {
                    formStatus.textContent = 'Message sent! Thank you for reaching out.';
                    contactForm.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (err) {
                const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
                window.location.href = `mailto:shariqueshafi5@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
                formStatus.textContent = 'Opening your email client to send to shariqueshafi5@gmail.com.';
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});
