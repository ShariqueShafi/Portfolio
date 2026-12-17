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

    // Contact form: EmailJS with auto-reply + mailto/Gmail fallback
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    if (contactForm && formStatus) {
        if (typeof emailjs !== 'undefined') {
            emailjs.init({ publicKey: 'JZvqmGFRL-LsrdRrO' });
        }

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const hp = contactForm.querySelector('input[name="bot-field"]');
            if (hp && hp.value.trim() !== '') {
                return;
            }
            const name = contactForm.querySelector('#name').value.trim();
            const email = contactForm.querySelector('#email').value.trim();
            const subject = contactForm.querySelector('#subject').value.trim() || 'Portfolio Inquiry';
            const message = contactForm.querySelector('#message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (submitBtn) submitBtn.disabled = true;
            formStatus.textContent = 'Sending message...';

            try {
                if (typeof emailjs === 'undefined') {
                    throw new Error('EmailJS SDK not loaded');
                }
                await emailjs.send('portfolio', 'template_fe9jm27', {
                    name,
                    from_name: name,
                    from_email: email,
                    subject,
                    message
                });
                formStatus.textContent = 'Message sent! Thank you for reaching out — a confirmation has been sent to your email.';
                contactForm.reset();
            } catch (err) {
                const fullBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
                const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=shariqueshafi5@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
                formStatus.innerHTML = `Could not send automatically. <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:600;">Click here to send via Gmail</a> or email shariqueshafi5@gmail.com.`;
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});
